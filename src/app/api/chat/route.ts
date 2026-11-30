import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { conversations } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { scenarios } from "@/lib/curriculum";
import { ruleReply, tutorOpening, type TutorMessage } from "@/lib/tutor";

export const dynamic = "force-dynamic";

type Message = TutorMessage;
const opening = tutorOpening;

async function aiReply(userText: string, scenario: string, level: string, nativeLang: string, history: Message[]) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const isAr = nativeLang === "ar";
  const system = `You are a patient Spanish conversation tutor for a ${isAr ? "Arabic" : "English"} speaker at CEFR ${level}. Scenario: ${scenario}. Reply ONLY in Spanish, 1-3 short sentences, keeping the conversation going. Also provide the natural ${isAr ? "Arabic" : "English"} translation of your reply in the "translation" field. Then evaluate the learner's last message. Return strict JSON: {"text":"...","translation":"...","correction":"...","tip":"..."}. Explanations in ${isAr ? "Arabic" : "English"}. If there is no error use empty strings.`;
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini", temperature: 0.7, max_tokens: 380,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        ...history.slice(-10).map((m) => ({ role: m.role === "tutor" ? "assistant" : "user", content: m.text })),
        { role: "user", content: userText },
      ],
    }), signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`AI provider returned ${response.status}`);
  const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
  const parsed = JSON.parse(data.choices?.[0]?.message?.content ?? "{}") as { text?: string; translation?: string; correction?: string; tip?: string };
  return {
    text: parsed.text ?? "¿Puedes repetirlo?",
    translation: parsed.translation ?? (isAr ? "هل يمكنك تكرار ذلك؟" : "Could you repeat that?"),
    correction: parsed.correction || undefined,
    tip: parsed.tip || undefined,
  };
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const rows = await db.select().from(conversations).where(eq(conversations.userId, user.id)).orderBy(desc(conversations.updatedAt)).limit(20);
  return Response.json({ conversations: rows });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as { conversationId?: number; scenario?: string; text?: string; level?: string };
  if (!body.scenario && !body.conversationId) return Response.json({ error: "Choose a scenario." }, { status: 400 });
  let row = body.conversationId
    ? (await db.select().from(conversations).where(eq(conversations.id, body.conversationId)).limit(1))[0]
    : undefined;
  if (row && row.userId !== user.id) return Response.json({ error: "Not found" }, { status: 404 });
  if (!row) {
    const scenario = scenarios.find((s) => s.id === body.scenario) ?? scenarios[0];
    const initialTutor = opening[scenario.id] ?? { es: "¡Hola! Empecemos.", ar: "مرحباً! لنبدأ.", en: "Hello! Let's start." };
    const initialText = initialTutor.es;
    const initialTranslation = user.nativeLang === "ar" ? initialTutor.ar : initialTutor.en;
    const [created] = await db.insert(conversations).values({
      userId: user.id, title: scenario.titleEn, scenario: scenario.id, level: ["A1","A2","B1","B2","C1","C2"].includes(String(body.level)) ? String(body.level) : "A1",
      mode: process.env.OPENAI_API_KEY ? "ai" : "rule-based",
      messages: [{ role: "tutor", text: initialText, translation: initialTranslation, at: new Date().toISOString() }],
    }).returning();
    return Response.json({ conversation: created });
  }
  const text = String(body.text ?? "").trim().slice(0, 500);
  if (!text) return Response.json({ error: "Type a message." }, { status: 400 });
  const history: Message[] = [...row.messages, { role: "learner", text, at: new Date().toISOString() }];
  let reply: { text: string; translation?: string; correction?: string; tip?: string };
  try {
    reply = (await aiReply(text, row.scenario, row.level, user.nativeLang, history)) ?? ruleReply(row.scenario, text, row.level, history.length, user.nativeLang);
  } catch {
    const fallback = ruleReply(row.scenario, text, row.level, history.length, user.nativeLang);
    reply = {
      ...fallback,
      tip: user.nativeLang === "ar"
        ? "نموذج الذكاء الاصطناعي غير متوفر مؤقتاً؛ يعمل المدرب التمريني المدمج."
        : "The AI model is temporarily unavailable; using the built-in practice tutor.",
    };
  }
  history.push({ role: "tutor", ...reply, at: new Date().toISOString() });
  const [updated] = await db.update(conversations).set({ messages: history, updatedAt: new Date() }).where(eq(conversations.id, row.id)).returning();
  return Response.json({ conversation: updated });
}
