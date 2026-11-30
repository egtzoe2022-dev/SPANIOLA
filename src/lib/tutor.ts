export type TutorMessage = {
  role: "tutor" | "learner";
  text: string;
  translation?: string;
  correction?: string;
  tip?: string;
  at: string;
};

export const tutorOpening: Record<string, { es: string; ar: string; en: string }> = {
  cafe: {
    es: "¡Hola! Bienvenida al café. Soy el camarero. ¿Qué desea tomar?",
    ar: "مرحباً! أهلاً بك في المقهى. أنا النادل. ماذا تود أن تشرب؟",
    en: "Hello! Welcome to the café. I'm the waiter. What would you like to have?",
  },
  hotel: {
    es: "Buenos días. Bienvenida al hotel. ¿En qué puedo ayudarle?",
    ar: "صباح الخير. مرحباً بك في الفندق. كيف يمكنني مساعدتك؟",
    en: "Good morning. Welcome to the hotel. How can I help you?",
  },
  directions: {
    es: "¡Hola! ¿En qué puedo ayudarte?",
    ar: "مرحباً! كيف أستطيع مساعدتك؟",
    en: "Hello! How can I help you?",
  },
  doctor: {
    es: "Buenos días. ¿Qué le pasa hoy?",
    ar: "صباح الخير. ما الذي تشكو منه اليوم؟",
    en: "Good morning. What brings you in today?",
  },
  shop: {
    es: "¡Hola! Tenemos fruta fresca. ¿Qué quiere comprar?",
    ar: "مرحباً! لدينا فواكه طازجة. ماذا تحب أن تشتري؟",
    en: "Hello! We have fresh fruit. What would you like to buy?",
  },
  smalltalk: {
    es: "¡Hola! Soy Pablo. ¿Cómo te llamas?",
    ar: "مرحباً! أنا بابلو. ما اسمك؟",
    en: "Hello! I'm Pablo. What is your name?",
  },
};

export function ruleReply(
  _scenario: string,
  input: string,
  level: string,
  turn: number,
  nativeLang = "ar",
): { text: string; translation: string; correction?: string; tip?: string } {
  const t = input.toLowerCase().trim();
  const isAr = nativeLang === "ar";
  const correction: string[] = [];
  const tip: string[] = [];

  if (/^(yo )?(quiero|quisiera)/.test(t) && !/por favor/.test(t)) {
    tip.push(isAr ? "أضف «por favor» لتجعل الطلب مهذباً وطبيعياً." : "Add «por favor» to make the request sound natural and polite.");
  }
  if (/yo soy|yo estoy/.test(t)) {
    correction.push(isAr ? "في الإسبانية يُحذف ضمير الفاعل غالباً: قل «Soy…» بدلاً من «Yo soy…»." : "Spanish usually drops the subject pronoun: «Soy…», not «Yo soy…».");
  }
  if (/muy bueno/.test(t) && /estoy/.test(t)) {
    correction.push(isAr ? "استخدم «estoy muy bien» للتعبير عن حالك، أما «muy bueno» فللأشياء." : "Use «estoy muy bien» for how you feel; «muy bueno» describes things.");
  }
  if (/^hola/.test(t) && turn > 1) {
    tip.push(isAr ? "حاول التوسع: ألقِ التحية ثم اطرح سؤالاً لإبقاء المحادثة حية." : "Try expanding: greet, then ask a question to keep the conversation alive.");
  }
  if (/donde|dónde/.test(t) && !/¿/.test(input)) {
    correction.push(isAr ? "الأسئلة بالإسبانية تحتاج علامة استفهام مقلوبة في البداية: «¿Dónde…?»." : "Spanish questions need an opening inverted question mark: «¿Dónde…?».");
  }

  let text: string;
  let translation: string;

  if (/\b(gracias|muchas gracias)\b/.test(t)) {
    text = "¡De nada! ¿Necesita algo más?";
    translation = isAr ? "عفواً! هل تحتاج إلى أي شيء آخر؟" : "You're welcome! Do you need anything else?";
  } else if (/\b(cuenta|pagar|bill)\b/.test(t)) {
    text = "Aquí tiene su cuenta. ¿Desea algo de postre antes de pagar?";
    translation = isAr ? "تفضل فاتورتك. هل ترغب في بعض الحلوى قبل الدفع؟" : "Here is your bill. Would you like some dessert before paying?";
  } else if (/\b(café|coffee|leche|té|agua)\b/.test(t)) {
    text = "Muy bien. ¿Algo de comer con la bebida?";
    translation = isAr ? "حسناً جداً. هل ترغب في شيء للأكل مع المشروب؟" : "Very well. Anything to eat with the drink?";
  } else if (/\b(habitación|hotel|noche|room)\b/.test(t)) {
    text = "Perfecto. ¿Cuántas noches piensa quedarse?";
    translation = isAr ? "ممتاز. كم ليلة تنوي الإقامة معنا؟" : "Perfect. How many nights do you plan to stay?";
  } else if (/\b(derecha|izquierda|recto|estación|metro)\b/.test(t)) {
    text = "Siga recto y gire a la izquierda. Está a cinco minutos andando.";
    translation = isAr ? "تابع السير مستقيماً ثم انعطف يساراً. على بُعد خمس دقائق مشياً." : "Go straight and turn left. It's a five-minute walk.";
  } else if (/\b(dolor|fiebre|duele|médico|garganta)\b/.test(t)) {
    text = "Entiendo. ¿Desde cuándo tiene esos síntomas?";
    translation = isAr ? "أفهم ذلك. منذ متى وأنت تشعر بهذه الأعراض؟" : "I understand. How long have you had those symptoms?";
  } else if (/\b(manzanas|fruta|cuánto|precio|euros|talla)\b/.test(t)) {
    text = "Son tres euros con cincuenta. ¿Quiere algo más?";
    translation = isAr ? "الحساب ثلاثة يورو وخمسون سنتاً. هل تريد شيئاً آخر؟" : "That's three euros fifty. Would you like anything else?";
  } else if (/^hola|^buenos/.test(t)) {
    text = "¡Hola! Mucho gusto. ¿Cómo estás hoy?";
    translation = isAr ? "مرحباً! تشرفت بلقائك. كيف حالك اليوم؟" : "Hello! Nice to meet you. How are you today?";
  } else if (/\?/.test(input)) {
    text = "Buena pregunta. En español podemos decir: «¿Qué tal va todo?» ¿Y a ti cómo te va?";
    translation = isAr ? "سؤال جيد. في الإسبانية نقول: «كيف تسير الأمور؟» وأنت، كيف تسير معك؟" : "Good question. In Spanish we can say: 'How's everything going?' And how are you doing?";
  } else if (level === "A1") {
    text = "¡Muy bien! Puedes añadir «por favor» o una pregunta para seguir conversando. ¿Qué más necesita?";
    translation = isAr ? "جيد جداً! يمكنك إضافة «من فضلك» أو طرح سؤال لمواصلة الحديث. ماذا تحتاج أيضاً؟" : "Very good! You can add 'please' or ask a question to keep chatting. What else do you need?";
  } else {
    text = "Interesante. ¿Puedes explicar un poco más con ejemplos de tu experiencia?";
    translation = isAr ? "مثير للاهتمام. هل يمكنك التوضيح أكثر بضرب أمثلة من واقع تجربتك؟" : "Interesting. Can you explain a little more with examples from your experience?";
  }

  if (!correction.length && !tip.length) {
    tip.push(isAr ? "محاولة ممتازة! جرب جملة أطول مع أدوات ربط مثل: «y» (و) أو «pero» (لكن) أو «porque» (لأن)." : "Good effort! Try a longer sentence with a connector: «y», «pero» or «porque».");
  }

  return {
    text,
    translation,
    correction: correction.join(" ") || undefined,
    tip: tip.join(" ") || undefined,
  };
}
