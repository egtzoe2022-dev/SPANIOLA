import { a0Lessons, a0Units } from "./curriculum/a0";
import { a1Lessons, a1Units } from "./curriculum/a1";
import { a2Lessons, a2Units } from "./curriculum/a2";
import { b1Lessons, b1Units } from "./curriculum/b1";
import { b2Lessons, b2Units } from "./curriculum/b2";
import { c1Lessons, c1Units } from "./curriculum/c1";
import { c2Lessons, c2Units } from "./curriculum/c2";
import type { LevelMeta, LessonSeed, UnitSeed } from "./curriculum/helpers";

export type { LevelMeta, LessonSeed, UnitSeed };
export { a0Lessons, a1Lessons, a2Lessons, b1Lessons, b2Lessons, c1Lessons, c2Lessons };

export const levels: LevelMeta[] = [
  { id: "A0", titleEn: "A0 · Preparatory (Start from Zero)", titleAr: "A0 · المستوى التمهيدي (ابدأ من الصفر)", descriptionEn: "True beginner prep: Spanish vowels, special letters (H, Ñ, J, LL), numbers 1–10, magic words & basic pronouns.", descriptionAr: "تمهيد حقيقي من الصفر: الحروف المتحركة والأصوات، الحروف الخاصة، الأرقام 1–10، الكلمات السحرية والضمائر الأساسية.", status: "published", color: "teal" },
  { id: "A1", titleEn: "AVE A1 · Acceso (A1.1–A1.2)", titleAr: "AVE A1 · المبتدئ (سرفانتس)", descriptionEn: "Instituto Cervantes AVE Global A1 (Temas 1–6): first contacts, family, food, city, routine and free time.", descriptionAr: "منهج AVE Global A1 لمعهد سرفانتس (المحاور 1–6): التعارف والأسرة والطعام والمدينة والروتين ووقت الفراغ.", status: "published", color: "emerald" },
  { id: "A2", titleEn: "AVE A2 · Plataforma (A2.1–A2.2)", titleAr: "AVE A2 · التأسيسي (سرفانتس)", descriptionEn: "Instituto Cervantes AVE Global A2 (Temas 1–6): experiences, shopping, biographies, travel, opinions and feelings.", descriptionAr: "منهج AVE Global A2 لمعهد سرفانتس (المحاور 1–6): التجارب والتسوق والسير الذاتية والسفر والآراء والمشاعر.", status: "published", color: "sky" },
  { id: "B1", titleEn: "AVE B1 · Umbral (B1.1–B1.4)", titleAr: "AVE B1 · المتوسط (سرفانتس)", descriptionEn: "Instituto Cervantes AVE Global B1 (Temas 1–12): encounters, health, housing, culture, work, protocol and ecology.", descriptionAr: "منهج AVE Global B1 لمعهد سرفانتس (المحاور 1–12): اللقاءات والصحة والسكن والثقافة وسوق العمل والبيئة.", status: "published", color: "violet" },
  { id: "B2", titleEn: "AVE B2 · Avanzado (B2.1–B2.4)", titleAr: "AVE B2 · المتقدم (سرفانتس)", descriptionEn: "Instituto Cervantes AVE Global B2 (Temas 1–12): character, debate, hypotheses, reported speech, art and gastronomy.", descriptionAr: "منهج AVE Global B2 لمعهد سرفانتس (المحاور 1–12): الشخصية والنقاش والفرضيات والكلام المنقول والفن والطهي.", status: "published", color: "amber" },
  { id: "C1", titleEn: "AVE C1 · Dominio (C1.1–C1.4)", titleAr: "AVE C1 · فوق المتقدم (سرفانتس)", descriptionEn: "Instituto Cervantes AVE Global C1 (Temas 1–12): media, exile, corporate negotiation, ecology, literature and DELE C1.", descriptionAr: "منهج AVE Global C1 لمعهد سرفانتس (المحاور 1–12): الإعلام والمنفى والتفاوض المؤسسي والبيئة والأدب وDELE C1.", status: "published", color: "rose" },
  { id: "C2", titleEn: "PCIC C2 · Maestría", titleAr: "PCIC C2 · الإتقان التام (سرفانتس)", descriptionEn: "Instituto Cervantes PCIC C2: scholarly critique, legal Spanish, literary prose and native-level pragmatics.", descriptionAr: "منهج معهد سرفانتس PCIC C2: النقد الأكاديمي والنصوص القانونية والأدب والطلاقة المتقنة.", status: "published", color: "indigo" },
];

export const units: UnitSeed[] = [
  ...a0Units,
  ...a1Units,
  ...a2Units,
  ...b1Units,
  ...b2Units,
  ...c1Units,
  ...c2Units,
];

export const allLessons: LessonSeed[] = [
  ...a0Lessons,
  ...a1Lessons,
  ...a2Lessons,
  ...b1Lessons,
  ...b2Lessons,
  ...c1Lessons,
  ...c2Lessons,
];

export const TOTAL_LESSONS = allLessons.length;

export const dailyWord = {
  es: "aprovechar", ar: "استغلّ / انتهز", en: "to make the most of",
  phraseEs: "¡Aprovecha el día!", phraseAr: "انتهز فرصة اليوم!", phraseEn: "Make the most of the day!",
};

export const scenarios = [
  { id: "cafe", titleEn: "AVE A1.1 T3 · La alimentación", titleAr: "AVE A1.1 م3 · في المقهى والمطعم", icon: "☕", promptEn: "You are at a café in Madrid. Order coffee, food and ask for the bill.", promptAr: "أنت في مقهى بمدريد. اطلب القهوة والطعام واطلب الفاتورة." },
  { id: "hotel", titleEn: "AVE A2.2 T4 · Viajes y alojamiento", titleAr: "AVE A2.2 م4 · السفر وحجز الفندق", icon: "🛎️", promptEn: "Check into a hotel, confirm breakfast and ask about transport.", promptAr: "سجّل الوصول في فندق وأكّد الإفطار واسأل عن المواصلات." },
  { id: "directions", titleEn: "AVE A1.2 T4 · La ciudad y el transporte", titleAr: "AVE A1.2 م4 · المدينة والمواصلات", icon: "🧭", promptEn: "Ask how to reach the metro station and buy a return ticket.", promptAr: "اسأل عن الطريق إلى محطة المترو واشترِ تذكرة ذهاب وعودة." },
  { id: "doctor", titleEn: "AVE A2.2 T6 / B1.2 T4 · La salud", titleAr: "AVE A2.2 م6 / B1.2 م4 · الصحة والعيادة", icon: "🩺", promptEn: "Describe your symptoms to the doctor and ask about treatment.", promptAr: "صف أعراضك للطبيب واسأل عن العلاج والجرعة." },
  { id: "shop", titleEn: "AVE A2.1 T2 · Ir de compras", titleAr: "AVE A2.1 م2 · التسوق والاستبدال", icon: "🛍️", promptEn: "Shop for clothes, compare options and ask about sizes or returns.", promptAr: "تسوّق لشراء الملابس وقارن الخيارات واسأل عن المقاس أو الاستبدال." },
  { id: "smalltalk", titleEn: "AVE B1.1 T1 · Encuentros y cambios", titleAr: "AVE B1.1 م1 · اللقاءات والتبادل الثقافي", icon: "💬", promptEn: "Meet a fellow Spanish learner at Instituto Cervantes and catch up.", promptAr: "قابِل زميلاً في معهد سرفانتس وتبادلا الحديث عن الحياة والدراسة." },
];
