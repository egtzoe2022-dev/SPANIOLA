import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { translations } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const LANGS = ["ar", "en", "es"] as const;
type Lang = (typeof LANGS)[number];

/** Transparent heuristic detection, not a neural language model. */
export function detectLanguage(text: string): Lang {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  const lower = text.toLowerCase();
  const spanishHints = ["¿", "¡", "ñ", " hola", " gracias", " buenos", " dónde", " qué", " porque", " eft ", " está", " soy", " quiero", " por favor", " mañana"];
  const englishHints = [" the ", " and ", " is ", " are ", " you ", " please", " where", " what", " hello", " thank", " good morning"];
  const s = spanishHints.filter((h) => lower.includes(h.trim())).length;
  const e = englishHints.filter((h) => lower.includes(h.trim())).length;
  if (s > e) return "es";
  if (e > s) return "en";
  return "es";
}

const examples: Record<string, string[]> = {
  hello: ["Hello, good morning.", "Hello, how are you?"],
  hola: ["¡Hola! ¿Cómo estás?", "Hola, buenos días."],
  gracias: ["Muchas gracias por tu ayuda.", "Gracias, hasta luego."],
  station: ["Where is the station?", "The station is nearby."],
  estación: ["¿Dónde está la estación?", "La estación está cerca."],
};

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const rows = await db.select().from(translations).where(eq(translations.userId, user.id)).orderBy(desc(translations.createdAt)).limit(100);
  return Response.json({ history: rows });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Record<string, unknown>;
  if (body.action === "favorite" || body.action === "delete") {
    const id = Number(body.id);
    if (body.action === "delete") await db.delete(translations).where(and(eq(translations.id, id), eq(translations.userId, user.id)));
    else {
      const [row] = await db.select().from(translations).where(and(eq(translations.id, id), eq(translations.userId, user.id))).limit(1);
      if (row) await db.update(translations).set({ favorite: !row.favorite }).where(eq(translations.id, id));
    }
    return Response.json({ ok: true });
  }
  const text = String(body.text ?? "").trim().slice(0, 500);
  if (!text) return Response.json({ error: "Enter text to translate." }, { status: 400 });
  const source: Lang = body.source === "auto" ? detectLanguage(text) : (LANGS.includes(body.source as Lang) ? body.source as Lang : "en");
  const target: Lang = LANGS.includes(body.target as Lang) ? body.target as Lang : "es";
  if (source === target) return Response.json({ error: "Choose two different languages." }, { status: 400 });
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(`${source}|${target}`)}`;
  try {
    const upstream = await fetch(url, { signal: AbortSignal.timeout(12000) });
    if (!upstream.ok) throw new Error(`Translation service returned ${upstream.status}`);
    const data = (await upstream.json()) as { responseData?: { translatedText?: string }; responseStatus?: number; responseDetails?: string };
    const translated = data.responseData?.translatedText?.trim();
    if (!translated || data.responseStatus && data.responseStatus >= 400) throw new Error(data.responseDetails ?? "No translation returned");
    const [saved] = await db.insert(translations).values({ userId: user.id, sourceLang: source, targetLang: target, sourceText: text, translatedText: translated }).returning();
    const key = text.toLowerCase().trim();
    return Response.json({
      translation: translated, source, target, detected: body.source === "auto", provider: "MyMemory",
      examples: Object.entries(examples).filter(([k]) => key.includes(k))[0]?.[1] ?? [],
      id: saved.id,
    });
  } catch (error) {
    return Response.json({ error: `Translation unavailable: ${error instanceof Error ? error.message : "network error"}. Saved translations remain available offline.` }, { status: 502 });
  }
}
