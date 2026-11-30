import type { PhraseEntry, WordEntry } from "@/db/schema";
import { allLessons } from "@/lib/curriculum";
import { conversations } from "@/lib/conversations";

const COMMON_EN_AR: Record<string, string> = {
  "it is completely silent": "صامت تماماً لا يُنطق",
  "like english 'ch'": "مثل 'ch' بالإنجليزية",
  "like arabic ح": "مثل حرف الحاء",
  "like k (keso)": "مثل حرف الكاف (كيسو)",
  "like kw (kweso)": "مثل كـو (KW)",
  "like ch": "مثل تش (CH)",
  "thank you": "شكراً",
  "thank you very much": "شكراً جزيلاً",
  "you're welcome": "عفواً / على الرحب",
  "goodbye": "وداعاً / إلى اللقاء",
  "please": "من فضلك",
  "sorry": "آسف / عفواً",
  "excuse me / sorry": "عفواً / آسف",
  "good morning": "صباح الخير",
  "good afternoon": "مساء الخير (بعد الظهر)",
  "good evening / good night": "مساء الخير / تصبح على خير",
  "good night / evening": "مساء الخير / تصبح على خير",
  "see you later": "إلى اللقاء لاحقاً",
  "how are you?": "كيف حالك؟",
  "very well, thank you": "بخير جداً، شكراً",
  "i want to learn": "أريد أن أتعلم",
  "i want to eat": "أريد أن آكل",
  "i want to speak spanish": "أريد أن أتحدث الإسبانية",
  "i have spanish": "لدي إسبانية",
  "i am spanish": "أنا إسباني",
  "i don't want spanish": "لا أريد الإسبانية",
  "i have water": "معي ماء",
  "i am thirsty": "أنا عطشان",
  "i am hungry": "أنا جائع",
  "i don't have time": "ليس لدي وقت",
  "the door": "الباب",
  "the phone": "الهاتف",
  "the book": "الكتاب",
  "a coffee": "قهوة",
  "sister": "أخت",
  "brother": "أخ",
  "mom": "أم / ماما",
  "dad": "أب / بابا",
  "friend": "صديق",
  "monday": "الإثنين",
  "tuesday": "الثلاثاء",
  "wednesday": "الأربعاء",
  "thursday": "الخميس",
  "friday": "الجمعة",
  "saturday": "السبت",
  "sunday": "الأحد",
  "sun": "شمس",
  "moon": "قمر",
  "water": "ماء",
  "table": "طاولة",
  "house": "بيت / منزل",
  "book": "كتاب",
  "cat": "قط",
  "coffee": "قهوة",
  "juice": "عصير",
  "red": "أحمر",
  "blue": "أزرق",
  "green": "أخضر",
  "white": "أبيض",
  "black": "أسود",
  "hello": "أهلاً / مرحباً",
  "yes": "نعم",
  "no": "لا",
};

let globalEnToAr: Map<string, string> | null = null;

function getGlobalEnToAr(): Map<string, string> {
  if (globalEnToAr) return globalEnToAr;
  const map = new Map<string, string>(Object.entries(COMMON_EN_AR));
  for (const l of allLessons) {
    for (const v of l.content.vocabulary) {
      const k = v.en.trim().toLowerCase();
      if (k && v.ar && !map.has(k)) map.set(k, v.ar);
    }
    for (const p of l.content.phrases) {
      const k = p.en.trim().toLowerCase();
      if (k && p.ar && !map.has(k)) map.set(k, p.ar);
    }
    for (const d of l.content.dialogue) {
      const k = d.en.trim().toLowerCase();
      if (k && d.ar && !map.has(k)) map.set(k, d.ar);
    }
  }
  for (const c of conversations) {
    for (const kp of c.keyPhrases) {
      const k = kp.en.trim().toLowerCase();
      if (k && kp.ar && !map.has(k)) map.set(k, kp.ar);
    }
  }
  globalEnToAr = map;
  return map;
}

export function lookupArabicForEnglish(
  enText: string,
  vocab: WordEntry[] = [],
  phrases: PhraseEntry[] = [],
): string | null {
  const clean = enText.trim().toLowerCase();
  if (!clean) return null;
  const vHit = vocab.find((v) => v.en.trim().toLowerCase() === clean);
  if (vHit?.ar) return vHit.ar;
  const pHit = phrases.find((p) => p.en.trim().toLowerCase() === clean);
  if (pHit?.ar) return pHit.ar;
  return getGlobalEnToAr().get(clean) ?? null;
}

export function formatOptionForArabic(
  option: string,
  vocab: WordEntry[] = [],
  phrases: PhraseEntry[] = [],
): string {
  const ar = lookupArabicForEnglish(option, vocab, phrases);
  if (!ar) return option;
  return `${ar} — (${option})`;
}

export function translateExercisePromptToAr(
  prompt: string,
  vocab: WordEntry[] = [],
  phrases: PhraseEntry[] = [],
): string {
  const trimmed = prompt.trim();

  // 1. "What does «X» mean?"
  const whatMeans = trimmed.match(/^What does «(.+?)» mean\?$/i);
  if (whatMeans) return `ما معنى «${whatMeans[1]}»؟`;

  // 2. "Type the Spanish expression for “X” (Y):"
  const typeExpr = trimmed.match(/^Type the Spanish expression for [“"](.+?)[”"](?: \((.+?)\))?:?$/i);
  if (typeExpr) {
    const ar = typeExpr[2] || lookupArabicForEnglish(typeExpr[1], vocab, phrases);
    return ar ? `اكتب التعبير الإسباني لـ «${ar}»:` : `اكتب التعبير الإسباني لـ «${typeExpr[1]}»:`;
  }

  // 3. "Type the Spanish word for 'X'..."
  const typeWord = trimmed.match(/^Type the Spanish word for ['"«](.+?)['"»](.*)$/i);
  if (typeWord) {
    const ar = lookupArabicForEnglish(typeWord[1], vocab, phrases) ?? typeWord[1];
    return `اكتب الكلمة الإسبانية لمعنى «${ar}»:`;
  }

  // 4. "Match each Spanish word or phrase with its meaning."
  if (/^Match each Spanish/i.test(trimmed)) {
    return "طابق كل كلمة أو عبارة إسبانية بمعناها الصحيح:";
  }

  // 5. "Listen and choose / pick..."
  const listenMatch = trimmed.match(/^Listen and (?:choose|pick) (?:the )?(?:word meaning ['"](.+?)['"]|.+?):?$/i);
  if (listenMatch) {
    if (listenMatch[1]) {
      const ar = lookupArabicForEnglish(listenMatch[1], vocab, phrases) ?? listenMatch[1];
      return `استمع ثم اختر الكلمة التي تعني «${ar}»:`;
    }
    return "استمع ثم اختر الإجابة الصحيحة:";
  }

  // 6. "Put the words in order..." / "Order: ..." / "Build: ..."
  const orderMatch = trimmed.match(/^(?:Put (?:the words )?in order|Order|Build(?: the sentence)?):\s*['"]?(.+?)['"]?$/i);
  if (orderMatch) {
    const ar = lookupArabicForEnglish(orderMatch[1], vocab, phrases);
    return ar ? `رتّب الكلمات لتكوين جملة: «${ar}»` : `رتّب الكلمات لتكوين الجملة الصحيحة (${orderMatch[1]}):`;
  }

  // 7. "Complete: «X» (Y)"
  const completeMatch = trimmed.match(/^Complete:\s*«(.+?)»(?:\s*\((.+?)\))?$/i);
  if (completeMatch) {
    const hintEn = completeMatch[2];
    const ar = hintEn ? lookupArabicForEnglish(hintEn, vocab, phrases) ?? hintEn : null;
    return ar ? `أكمل الفراغ: «${completeMatch[1]}» (${ar})` : `أكمل الفراغ في الجملة: «${completeMatch[1]}»`;
  }

  // 8. "How do you say 'X' in Spanish?"
  const howSay = trimmed.match(/^How do you say ['"](.+?)['"] in Spanish\??$/i);
  if (howSay) {
    const ar = lookupArabicForEnglish(howSay[1], vocab, phrases) ?? howSay[1];
    return `كيف تقول «${ar}» بالإسبانية؟`;
  }

  // 9. "Choose..." / "Which..."
  if (/^Choose/i.test(trimmed)) return `اختر الإجابة الصحيحة (${trimmed}):`;
  if (/^Which/i.test(trimmed)) return `اختر الخيار الصحيح (${trimmed}):`;
  if (/^Translate/i.test(trimmed)) return `ترجم إلى الإسبانية (${trimmed}):`;

  return trimmed;
}

export function translateHintToAr(hint: string): string {
  const sw = hint.match(/^Starts with «(.+?)»$/i);
  if (sw) return `تبدأ بـ «${sw[1]}»`;
  const swPlain = hint.match(/^Starts with (.+)$/i);
  if (swPlain) return `تبدأ بـ ${swPlain[1]}`;
  const letters = hint.match(/^(\d+) letters:\s*(.+)$/i);
  if (letters) return `تتكون من ${letters[1]} حروف: ${letters[2]}`;
  return hint;
}

export function translateExplanationToAr(
  explanation: string,
  vocab: WordEntry[] = [],
  phrases: PhraseEntry[] = [],
): string {
  const full = explanation.match(/^«(.+?)» means [“"](.+?)[”"] in English — «(.+?)» in Arabic\.$/i);
  if (full) return `«${full[1]}» تعني «${full[3]}» بالعربية (${full[2]}).`;

  const simple = explanation.match(/^«(.+?)» means (.+?)\.?$/i);
  if (simple) {
    const ar = lookupArabicForEnglish(simple[2], vocab, phrases);
    if (ar) return `«${simple[1]}» تعني «${ar}».`;
  }

  if (/^Matching Spanish expressions/i.test(explanation)) {
    return "ربط الكلمات الإسبانية بمعانيها يقوّي التذكّر السريع.";
  }

  return explanation;
}
