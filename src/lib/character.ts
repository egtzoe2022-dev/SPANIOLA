export type CharacterId = "boy" | "girl";

export type ArgentineCharacter = {
  id: CharacterId;
  name: string;
  nameAr: string;
  roleEn: string;
  roleAr: string;
  attireEn: string;
  attireAr: string;
  image: string;
  greetingEs: string;
  greetingAr: string;
  greetingEn: string;
  pitch: number;
};

export const CHARACTER_STORAGE_KEY = "martinto:character:v1";

export const ARGENTINE_CHARACTERS: Record<CharacterId, ArgentineCharacter> = {
  boy: {
    id: "boy",
    name: "Mateo",
    nameAr: "ماتيو",
    roleEn: "Argentine Male Coach",
    roleAr: "المدرب الأرجنتيني (صوت ولد)",
    attireEn: "Navy gaucho beret (boina), sky-blue woven poncho & wooden mate",
    attireAr: "قبعة الغاوتشو الأرجنتينية (Boina)، بونشو سماوي منسوج، وكأس المتة التقليدي",
    image: "/characters/mateo-ar.jpg",
    greetingEs: "¡Hola che! Soy Mateo de Buenos Aires. ¡Vamos a hablar español juntos!",
    greetingAr: "أهلاً يا صاح! أنا ماتيو من بوينس آيرس. يلا نتكلم إسباني سوا!",
    greetingEn: "Hey mate! I'm Mateo from Buenos Aires. Let's speak Spanish together!",
    pitch: 0.93,
  },
  girl: {
    id: "girl",
    name: "Camila",
    nameAr: "كاميلا",
    roleEn: "Argentine Female Coach",
    roleAr: "المدربة الأرجنتينية (صوت بنت)",
    attireEn: "Traditional folklore paisana skirt, striped Argentine shawl & mate",
    attireAr: "الزي الفلكلوري الأرجنتيني (Paisana)، شال/بونشو مقلّم، وشريطة سماوية مع المتة",
    image: "/characters/camila-ar.jpg",
    greetingEs: "¡Hola! Soy Camila de Buenos Aires. Qué lindo aprender español con vos.",
    greetingAr: "أهلاً بك! أنا كاميلا من بوينس آيرس. يسعدني أن تتعلم الإسبانية معي.",
    greetingEn: "Hi! I'm Camila from Buenos Aires. So glad to learn Spanish with you.",
    pitch: 1.25,
  },
};

export function getSavedCharacter(): CharacterId | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CHARACTER_STORAGE_KEY);
    return val === "boy" || val === "girl" ? val : null;
  } catch {
    return null;
  }
}

export function saveCharacterChoice(id: CharacterId): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CHARACTER_STORAGE_KEY, id);
  } catch {
    // Ignore storage restriction
  }
}
