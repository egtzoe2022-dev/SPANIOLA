import { normalizeAnswer } from "@/lib/learning";

export type Cefr = "A0" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type TutorTurn = { role: "tutor"; es: string; ar: string; en: string; note?: string };
export type LearnerTurn = {
  role: "you";
  promptEn: string; promptAr: string;
  model: string;
  accept: string[];
  hintEn: string; hintAr: string;
  cultureEn?: string; cultureAr?: string;
};
export type ConversationTurn = TutorTurn | LearnerTurn;

export type Conversation = {
  id: string; level: Cefr; icon: string; minutes: number;
  situationEn: string; situationAr: string;
  settingEn: string; settingAr: string;
  goalEn: string; goalAr: string;
  turns: ConversationTurn[];
  keyPhrases: { es: string; ar: string; en: string }[];
};

const tutor = (es: string, ar: string, en: string, note?: string): TutorTurn => ({ role: "tutor", es, ar, en, note });
const you = (
  promptEn: string, promptAr: string, model: string, accept: string[], hintEn: string, hintAr: string,
  culture?: { en: string; ar: string },
): LearnerTurn => ({
  role: "you", promptEn, promptAr, model, accept, hintEn, hintAr,
  cultureEn: culture?.en, cultureAr: culture?.ar,
});

/**
 * Bundled offline speaking tasks ("Tareas finales") aligned with
 * Instituto Cervantes AVE Global (A1–C1) and PCIC (C2).
 */
export const conversations: Conversation[] = [
  // ===================== A0 (التمهيدي - Pre-A1) =====================
  {
    id: "a0-hola-soy", level: "A0", icon: "🌱", minutes: 3,
    situationEn: "A0.1: Your very first Spanish hello", situationAr: "A0.1 التمهيدي: أول تحية لك بالإسبانية",
    settingEn: "Absolute beginner warm-up with Camila. Just 3 tiny words to say hello and your name.", settingAr: "تسخين لطيف للمبتدئ من الصفر مع كاميلا. 3 كلمات بسيطة فقط للتحية وذكر اسمك.",
    goalEn: "Say «Hola», «Yo soy...» and «Gracias».", goalAr: "قل «Hola» و «Yo soy...» و «Gracias».",
    turns: [
      tutor("¡Hola! Yo soy Camila. ¿Cómo te llamás?", "أهلاً! أنا كاميلا. ما اسمك؟", "Hi! I am Camila. What is your name?", "Remember: H is silent, so Hola sounds like 'ola'."),
      you("Say hello and your name (e.g. Hola, yo soy...)", "قل مرحباً واذكر اسمك (مثال: Hola, yo soy Omar)", "Hola, yo soy Omar.", ["hola", "yo soy", "soy", "me llamo"], "Start with «Hola, yo soy...»", "ابدأ بـ «Hola, yo soy...» ثم اسمك"),
      tutor("¡Mucho gusto! Bienvenido al español.", "تشرفت بك! أهلاً بك في الإسبانية.", "Nice to meet you! Welcome to Spanish."),
      you("Say «Thank you» (Gracias)", "قل «شكراً» بالإسبانية (Gracias)", "Gracias.", ["gracias", "muchas gracias"], "Say «Gracias»", "قل «Gracias»"),
      tutor("¡De nada! ¡Muy bien!", "عفواً! ممتاز جداً!", "You're welcome! Very good!"),
    ],
    keyPhrases: [
      { es: "¡Hola!", ar: "أهلاً! (H صامتة)", en: "Hello!" },
      { es: "Yo soy...", ar: "أنا...", en: "I am..." },
      { es: "Gracias", ar: "شكراً", en: "Thank you" },
      { es: "De nada", ar: "عفواً", en: "You're welcome" },
    ],
  },
  {
    id: "a0-agua-por-favor", level: "A0", icon: "💧", minutes: 3,
    situationEn: "A0.2: Polite words — Water & Coffee", situationAr: "A0.2 التمهيدي: الكلمات السحرية وطلب ماء أو قهوة",
    settingEn: "Practice «por favor», «gracias» and numbers 1–2 in a friendly café.", settingAr: "تدرّب على «من فضلك» و«شكراً» والأرقام 1 و 2 في مقهى لطيف.",
    goalEn: "Ask politely for water or coffee and say goodbye.", goalAr: "اطلب ماءً أو قهوة بلطف وقل إلى اللقاء.",
    turns: [
      tutor("¡Buen día! ¿Agua o café?", "يوم سعيد! ماء أم قهوة؟", "Good day! Water or coffee?"),
      you("Ask for water or coffee with «por favor»", "اطلب ماءً أو قهوة مع «por favor»", "Agua, por favor.", ["agua", "cafe", "café", "por favor", "un cafe", "dos"], "Say «Agua, por favor» or «Café, por favor»", "قل «Agua, por favor» أو «Café, por favor»"),
      tutor("Aquí tiene. ¿Uno o dos?", "تفضّل. واحد أم اثنان؟", "Here you go. One or two?"),
      you("Say «Uno, gracias» or «Dos, gracias»", "قل «واحد، شكراً» أو «اثنان، شكراً»", "Uno, gracias.", ["uno", "dos", "gracias"], "Say «Uno, gracias»", "قل «Uno, gracias»"),
      tutor("¡De nada! ¡Chau!", "عفواً! مع السلامة!", "You're welcome! Bye!"),
    ],
    keyPhrases: [
      { es: "Agua, por favor", ar: "ماء، من فضلك", en: "Water, please" },
      { es: "Uno / Dos", ar: "واحد / اثنان", en: "One / Two" },
      { es: "¡Chau!", ar: "مع السلامة!", en: "Bye!" },
    ],
  },
  {
    id: "a0-buenos-dias", level: "A0", icon: "☀️", minutes: 3,
    situationEn: "A0.3: Morning greeting & how are you", situationAr: "A0.3 التمهيدي: تحية الصباح والسؤال عن الحال",
    settingEn: "Say good morning, answer «How are you?», and say goodbye politely.", settingAr: "ألقِ تحية الصباح وأجب عن «كيف حالك؟» وودّع بلطف.",
    goalEn: "Use «Buenos días», «Muy bien, gracias» and «Hasta luego».", goalAr: "استخدم «Buenos días» و «Muy bien, gracias» و «Hasta luego».",
    turns: [
      tutor("¡Buenos días! ¿Cómo estás hoy?", "صباح الخير! كيف حالك اليوم؟", "Good morning! How are you today?"),
      you("Say good morning and that you are very well", "قل صباح الخير وإنك بخير جداً", "Buenos días, muy bien, gracias.", ["buenos dias", "buenos días", "muy bien", "bien", "gracias"], "Say «Buenos días, muy bien, gracias»", "قل «Buenos días, muy bien, gracias»"),
      tutor("¡Qué bueno! Yo también estoy bien. ¡Hasta luego!", "رائع! أنا أيضاً بخير. إلى اللقاء!", "Great! I am fine too. See you later!"),
      you("Say «See you later» (Hasta luego / Chau)", "قل «إلى اللقاء» (Hasta luego أو Chau)", "Hasta luego.", ["hasta luego", "hasta manana", "hasta mañana", "chau", "adios", "adiós"], "Say «Hasta luego» or «Chau»", "قل «Hasta luego» أو «Chau»"),
    ],
    keyPhrases: [
      { es: "¡Buenos días!", ar: "صباح الخير!", en: "Good morning!" },
      { es: "Muy bien, gracias", ar: "بخير جداً، شكراً", en: "Very well, thank you" },
      { es: "Hasta luego", ar: "إلى اللقاء", en: "See you later" },
    ],
  },
  {
    id: "a0-mi-familia", level: "A0", icon: "🏠", minutes: 3,
    situationEn: "A0.4: My family & my friend", situationAr: "A0.4 التمهيدي: عائلتي وصديقي",
    settingEn: "Show a photo and name your brother, sister or friend in short 3-word phrases.", settingAr: "تحدّث عن أخيك أو أختك أو صديقك بجمل من 3 كلمات فقط.",
    goalEn: "Use «Él es mi...» and «Ella es mi...».", goalAr: "استخدم «Él es mi...» و «Ella es mi...».",
    turns: [
      tutor("¡Mira la foto! ¿Quién es él?", "انظر للصورة! من هو؟", "Look at the photo! Who is he?"),
      you("Say «He is my friend» or «He is my brother»", "قل «هو صديقي» أو «هو أخي»", "Él es mi amigo.", ["el es mi amigo", "él es mi amigo", "el es mi hermano", "él es mi hermano", "mi amigo", "mi hermano"], "Say «Él es mi amigo» or «Él es mi hermano»", "قل «Él es mi amigo» أو «Él es mi hermano»"),
      tutor("¡Qué lindo! ¿Y quién es ella?", "لطيف! ومن هي؟", "How nice! And who is she?"),
      you("Say «She is my sister» or «She is my mom»", "قل «هي أختي» أو «هي أمي»", "Ella es mi hermana.", ["ella es mi hermana", "ella es mi mama", "ella es mi mamá", "mi hermana", "mi mama"], "Say «Ella es mi hermana»", "قل «Ella es mi hermana»"),
    ],
    keyPhrases: [
      { es: "Él es mi hermano", ar: "هو أخي", en: "He is my brother" },
      { es: "Ella es mi hermana", ar: "هي أختي", en: "She is my sister" },
      { es: "Mi amigo / Mi amiga", ar: "صديقي / صديقتي", en: "My friend (m./f.)" },
    ],
  },
  {
    id: "a0-cuanto-cuesta", level: "A0", icon: "🛍️", minutes: 3,
    situationEn: "A0.5: How much is it? & «Quiero...»", situationAr: "A0.5 التمهيدي: كم السعر؟ و«أريد...»",
    settingEn: "Ask the price of a book or coffee and say what you want.", settingAr: "اسأل عن سعر كتاب أو قهوة وقل ما تريد بعبارة بسيطة.",
    goalEn: "Use «¿Cuánto cuesta?» and «Quiero...».", goalAr: "استخدم «¿Cuánto cuesta?» و «Quiero...».",
    turns: [
      tutor("¡Hola! Tengo libros y café. ¿Qué quieres?", "مرحباً! عندي كتب وقهوة. ماذا تريد؟", "Hi! I have books and coffee. What do you want?"),
      you("Say «I want a book, please» or «I want a coffee»", "قل «أريد كتاباً» أو «أريد قهوة»", "Quiero un libro, por favor.", ["quiero un libro", "quiero un cafe", "quiero un café", "quiero agua", "quiero"], "Start with «Quiero...»", "ابدأ بـ «Quiero...»"),
      tutor("Aquí tienes. Cuesta cinco euros.", "تفضّل. سعره خمسة يورو.", "Here you go. It costs five euros."),
      you("Say «Thank you, goodbye!»", "قل «شكراً، إلى اللقاء!»", "Muchas gracias, chau.", ["gracias", "muchas gracias", "chau", "adios", "adiós"], "Say «Gracias, chau»", "قل «Gracias, chau»"),
    ],
    keyPhrases: [
      { es: "Quiero un libro", ar: "أريد كتاباً", en: "I want a book" },
      { es: "¿Cuánto cuesta?", ar: "كم السعر؟", en: "How much does it cost?" },
      { es: "Cinco euros", ar: "خمسة يورو", en: "Five euros" },
    ],
  },

  // ===================== A1 (AVE A1.1 & A1.2) =====================
  {
    id: "ave-a1-primeros-contactos", level: "A1", icon: "👋", minutes: 6,
    situationEn: "AVE A1.1 T1: First contacts & personal details", situationAr: "AVE A1.1 م1: التعارف والبيانات الشخصية",
    settingEn: "Your first day in the Instituto Cervantes A1 group. Introduce yourself to a classmate.", settingAr: "أول يوم لك في دورة A1 بمعهد سرفانتس. عرّف بنفسك لزميلك.",
    goalEn: "Greet, give your name, nationality and profession.", goalAr: "ألقِ التحية، واذكر اسمك وجنسيتك ومهنتك.",
    turns: [
      tutor("¡Hola! Buenos días. Me llamo Carmen. ¿Cómo te llamas tú?", "مرحباً! صباح الخير. اسمي كارمن. ما اسمك أنت؟", "Hello! Good morning. My name is Carmen. What is your name?"),
      you("Give your name and say pleased to meet you.", "اذكر اسمك وقل تشرفت بلقائك.", "Me llamo Nadia. Mucho gusto.", ["me llamo nadia mucho gusto", "soy nadia mucho gusto", "me llamo karim mucho gusto", "hola me llamo omar mucho gusto"], "«Me llamo [nombre]. Mucho gusto.»", "«Me llamo [الاسم]. Mucho gusto.»"),
      tutor("El gusto es mío. ¿De dónde eres y dónde vives?", "الشرف لي. من أين أنت وأين تسكن؟", "The pleasure is mine. Where are you from and where do you live?"),
      you("Say where you are from and where you live now.", "قل بلدك وأين تعيش الآن.", "Soy de Egipto y vivo en Madrid.", ["soy de egipto y vivo en madrid", "soy de marruecos y vivo en madrid", "soy de espana y vivo en sevilla", "vengo de egipto vivo en madrid"], "«Soy de Egipto y vivo en Madrid.»", "«Soy de Egipto y vivo en Madrid.»", { en: "Use «ser de» for origin and «vivir en» for current residence.", ar: "استخدم «ser de» للأصل و«vivir en» لمكان السكن الحالي." }),
      tutor("¡Qué bien! ¿A qué te dedicas?", "رائع! ما عملك؟", "Great! What do you do for a living?"),
      you("Say you are an engineer or student (no un/una).", "قل إنك مهندس أو طالب (بدون أداة نكرة).", "Soy ingeniera y estudio español.", ["soy ingeniera y estudio espanol", "soy ingeniero y estudio espanol", "soy estudiante de espanol", "trabajo como ingeniera"], "«Soy ingeniera y estudio español.»", "«Soy ingeniera y estudio español.»", { en: "Omit «un/una» before professions after «ser».", ar: "تُحذف أداة النكرة قبل المهن بعد الفعل «ser»." }),
      tutor("¿Qué idiomas hablas?", "ما اللغات التي تتحدثها؟", "What languages do you speak?"),
      you("Say you speak Arabic, English and a little Spanish.", "قل إنك تتحدث العربية والإنجليزية وقليلاً من الإسبانية.", "Hablo árabe, inglés y un poco de español.", ["hablo arabe ingles y un poco de espanol", "hablo arabe e ingles y un poco de espanol", "hablo espanol un poco y arabe"], "«Hablo árabe, inglés y un poco de español.»", "«Hablo árabe, inglés y un poco de español.»"),
      tutor("¿Y cuál es tu correo o número para el grupo de clase?", "وما بريدك أو رقمك لمجموعة الصف؟", "And what is your email or number for the class group?"),
      you("Give your email address and say see you tomorrow.", "اذكر بريدك الإلكتروني وقل أراك غداً.", "Mi correo es nadia arroba correo punto es. ¡Hasta mañana!", ["mi correo es nadia arroba correo punto es hasta manana", "es nadia arroba correo punto es hasta manana", "mi correo es nadia hasta manana"], "«Mi correo es nadia arroba correo punto es. ¡Hasta mañana!»", "«Mi correo es nadia arroba correo punto es. ¡Hasta mañana!»"),
    ],
    keyPhrases: [
      { es: "Me llamo… Mucho gusto.", ar: "اسمي… تشرفت بلقائك.", en: "My name is… Nice to meet you." },
      { es: "Soy de… y vivo en…", ar: "أنا من… وأعيش في…", en: "I am from… and I live in…" },
      { es: "¿A qué te dedicas?", ar: "ما عملك؟", en: "What do you do?" },
    ],
  },
  {
    id: "ave-a1-familia-amigos", level: "A1", icon: "👨‍👩‍👧‍👦", minutes: 6,
    situationEn: "AVE A1.1 T2: Family & describing people", situationAr: "AVE A1.1 م2: الأسرة ووصف الأشخاص",
    settingEn: "Showing a family photo to a new friend at the café.", settingAr: "تعرض صورة عائلية لصديق جديد في المقهى.",
    goalEn: "Introduce family members and describe looks and character.", goalAr: "عرّف أفراد أسرتك وصف شكلهم وطباعهم.",
    turns: [
      tutor("¡Qué foto tan bonita! ¿Quiénes son?", "يا لها من صورة جميلة! من هؤلاء؟", "What a lovely photo! Who are they?"),
      you("Say they are your parents and your older brother.", "قل إنهم والداك وأخوك الأكبر.", "Son mis padres y mi hermano mayor.", ["son mis padres y mi hermano mayor", "son mi padre mi madre y mi hermano", "estos son mis padres y mi hermano"], "«Son mis padres y mi hermano mayor.»", "«Son mis padres y mi hermano mayor.»"),
      tutor("¿Cómo es tu hermano?", "كيف يبدو أخوك (شكلاً وشخصية)؟", "What is your brother like?"),
      you("Say he is tall, wears glasses and is very friendly.", "قل إنه طويل، يرتدي نظارات ولطيف جداً.", "Es alto, lleva gafas y es muy simpático.", ["es alto lleva gafas y es muy simpatico", "es alto tiene gafas y es simpatico", "es muy simpatico y lleva gafas"], "«Es alto, lleva gafas y es muy simpático.»", "«Es alto, lleva gafas y es muy simpático.»", { en: "Use «ser» for permanent traits and «llevar» for accessories.", ar: "استخدم «ser» للصفات الدائمة و«llevar» للنظارات والملابس." }),
      tutor("¿Cuántos años tiene y dónde vive?", "كم عمره وأين يسكن؟", "How old is he and where does he live?"),
      you("Say he is thirty years old and lives in Valencia.", "قل إن عمره ثلاثون عاماً ويسكن في فالنسيا.", "Tiene treinta años y vive en Valencia.", ["tiene treinta anos y vive en valencia", "tiene 30 anos y vive en valencia", "tiene treinta anos vive en valencia"], "«Tiene treinta años y vive en Valencia.»", "«Tiene treinta años y vive en Valencia.»"),
      tutor("¿Y cómo estás tú hoy en clase?", "وكيف حالك أنت اليوم في الصف؟", "And how are you today in class?"),
      you("Say you are very happy and eager to learn.", "قل إنك سعيد جداً ومتحمس للتعلّم.", "Estoy muy contento y con ganas de aprender.", ["estoy muy contento y con ganas de aprender", "estoy muy contenta y feliz", "hoy estoy muy contento"], "«Estoy muy contento.»", "«Estoy muy contento.»"),
    ],
    keyPhrases: [
      { es: "Son mis padres y mi hermano.", ar: "إنهم والداي وأخي.", en: "They are my parents and my brother." },
      { es: "Es alto y lleva gafas.", ar: "هو طويل ويرتدي نظارات.", en: "He is tall and wears glasses." },
      { es: "Tiene treinta años.", ar: "عمره ثلاثون عاماً.", en: "He is thirty years old." },
    ],
  },
  {
    id: "cafe-order", level: "A1", icon: "☕", minutes: 6,
    situationEn: "AVE A1.1 T3: Ordering at a Madrid café", situationAr: "AVE A1.1 م3: التغذية والطلب في مقهى بمدريد",
    settingEn: "A busy morning café in Madrid. You want coffee and a pastry.", settingAr: "مقهى مزدحم صباحًا في مدريد. تريد قهوة ومعجنات.",
    goalEn: "Order politely, ask the price and pay.", goalAr: "اطلب بأدب واسأل عن السعر وادفع.",
    turns: [
      tutor("¡Buenos días! ¿Qué le pongo?", "صباح الخير! ماذا أقدّم لك؟", "Good morning! What can I get you?"),
      you("Ask for a coffee with milk, politely.", "اطلب قهوة باللبن بأدب.", "Un café con leche, por favor.", ["un cafe con leche por favor", "cafe con leche por favor", "quiero un cafe con leche", "me pone un cafe con leche"], "«Un café con leche, por favor.»", "«Un café con leche, por favor.»", { en: "«Por favor» turns a demand into a polite request.", ar: "«Por favor» تحوّل الطلب إلى صيغة مهذّبة." }),
      tutor("¿Algo para comer? Las tostadas con aceite están recién hechas.", "هل تريد شيئًا للأكل؟ الخبز المحمص بالزيت طازج.", "Anything to eat? The olive-oil toast is freshly made."),
      you("Say yes and ask for toast with olive oil.", "قل نعم واطلب خبزاً محمصاً بالزيت.", "Sí, una tostada con aceite, por favor.", ["si una tostada con aceite por favor", "una tostada con aceite por favor", "si quiero una tostada", "me pone una tostada con aceite"], "«Sí, una tostada con aceite, por favor.»", "«Sí, una tostada con aceite, por favor.»"),
      tutor("Perfecto. ¿Para tomar aquí o para llevar?", "ممتاز. هل تتناولها هنا أم تأخذها معك؟", "Perfect. For here or to go?"),
      you("Say you will eat here.", "قل إنك ستتناولها هنا.", "Para tomar aquí.", ["para tomar aqui", "aqui", "para aqui", "tomar aqui"], "«Para tomar aquí.»", "«Para tomar aquí.»", { en: "«Para llevar» = takeaway; «para tomar aquí» = eat in.", ar: "«Para llevar» = تيك أواي؛ «para tomar aquí» = في المكان." }),
      tutor("Muy bien. Son tres euros con veinte.", "حسنًا. الحساب ثلاثة يورو وعشرون سنتًا.", "Very good. That's three euros twenty."),
      you("Ask whether they accept card.", "اسأل هل يقبلون البطاقة.", "¿Aceptan tarjeta?", ["aceptan tarjeta", "puedo pagar con tarjeta", "acepta tarjeta", "se puede pagar con tarjeta"], "«¿Aceptan tarjeta?»", "«¿Aceptan tarjeta?»"),
      tutor("Sí, claro. Puede pagar con tarjeta o en efectivo.", "نعم بالطبع. يمكن الدفع بالبطاقة أو نقدًا.", "Yes of course. You can pay by card or in cash."),
      you("Thank them and say goodbye.", "اشكرهم وقل مع السلامة.", "Gracias, hasta luego.", ["gracias hasta luego", "muchas gracias hasta luego", "gracias adios", "gracias hasta pronto"], "«Gracias, hasta luego.»", "«Gracias, hasta luego.»"),
    ],
    keyPhrases: [
      { es: "¿Qué le pongo?", ar: "ماذا أقدّم لك؟", en: "What can I get you?" },
      { es: "Para llevar / Para tomar aquí", ar: "تيك أواي / في المكان", en: "To go / For here" },
      { es: "¿Aceptan tarjeta?", ar: "هل تقبلون البطاقة؟", en: "Do you accept card?" },
    ],
  },
  {
    id: "ave-a1-ciudad-rutina", level: "A1", icon: "🚇", minutes: 7,
    situationEn: "AVE A1.2 T4–T6: Directions, transport & weekend plans", situationAr: "AVE A1.2 م4–6: المدينة والمواصلات والاتفاق على موعد",
    settingEn: "Asking a local for metro directions and arranging a weekend meetup.", settingAr: "تسأل عن محطة المترو وترتّب لقاءً في عطلة نهاية الأسبوع.",
    goalEn: "Ask directions, mention your daily schedule and arrange a time.", goalAr: "اسأل عن الاتجاهات، واذكر جدولك، واتفق على موعد.",
    turns: [
      tutor("Perdone, ¿necesita ayuda para orientarse?", "عفوًا، هل تحتاج مساعدة لمعرفة الطريق؟", "Excuse me, do you need help finding your way?"),
      you("Ask where the metro station is.", "اسأل أين محطة المترو.", "¿Dónde está la estación de metro?", ["donde esta la estacion de metro", "donde queda el metro", "como llego a la estacion de metro"], "«¿Dónde está la estación de metro?»", "«¿Dónde está la estación de metro?»"),
      tutor("Siga todo recto y gire a la derecha enfrente del mercado.", "امشِ مستقيماً وانعطف يميناً مقابل السوق.", "Go straight ahead and turn right opposite the market."),
      you("Ask if it is far on foot.", "اسأل هل هي بعيدة مشياً.", "¿Está lejos a pie?", ["esta lejos a pie", "esta lejos", "queda lejos andando"], "«¿Está lejos a pie?»", "«¿Está lejos a pie?»"),
      tutor("No, cinco minutos andando. ¿Vas a trabajar ahora?", "لا، خمس دقائق مشياً. هل أنت ذاهب للعمل الآن؟", "No, a five-minute walk. Are you going to work now?"),
      you("Say you finish at six and ask if they want to meet on Saturday.", "قل إنك تنتهي في السادسة واقترح اللقاء يوم السبت.", "Salgo a las seis. ¿Quedamos el sábado por la tarde?", ["salgo a las seis quedamos el sabado por la tarde", "termino a las seis quedamos el sabado", "salgo a las seis vamos a quedar el sabado"], "«Salgo a las seis. ¿Quedamos el sábado?»", "«Salgo a las seis. ¿Quedamos el sábado?»"),
      tutor("¡Vale, genial! Quedamos a las siete en la plaza.", "حسناً، رائع! نلتقي في السابعة بالساحة.", "Great! Let's meet at seven in the square."),
      you("Confirm and say see you on Saturday.", "أكّد وقل أراك يوم السبت.", "Perfecto, nos vemos el sábado.", ["perfecto nos vemos el sabado", "vale hasta el sabado", "genial nos vemos el sabado"], "«Perfecto, nos vemos el sábado.»", "«Perfecto, nos vemos el sábado.»"),
    ],
    keyPhrases: [
      { es: "Siga todo recto y gire…", ar: "امشِ مستقيماً ثم انعطف…", en: "Go straight and turn…" },
      { es: "Salgo a las seis.", ar: "أنتهي / أخرج في السادسة.", en: "I finish at six." },
      { es: "¿Quedamos el sábado?", ar: "هل نلتقي يوم السبت؟", en: "Shall we meet on Saturday?" },
    ],
  },

  // ===================== A2 (AVE A2.1 & A2.2) =====================
  {
    id: "ave-a2-experiencias", level: "A2", icon: "🗓️", minutes: 8,
    situationEn: "AVE A2.1 T1 & T3: Experiences & past stories", situationAr: "AVE A2.1 م1 و3: التجارب الشخصية وسرد الماضي",
    settingEn: "Chatting with a classmate about travels, experiences and last weekend.", settingAr: "دردشة مع زميل حول تجارب السفر وما فعلتماه نهاية الأسبوع.",
    goalEn: "Contrast pretérito perfecto and pretérito indefinido accurately.", goalAr: "وظّف الماضي التام القريب والماضي البسيط بدقة.",
    turns: [
      tutor("¿Alguna vez has visitado Andalucía?", "هل سبق لك أن زرت الأندلس؟", "Have you ever visited Andalusia?"),
      you("Say yes, you went to Granada last year and loved it.", "قل نعم، ذهبت إلى غرناطة العام الماضي وأحببتها كثيراً.", "Sí, el año pasado fui a Granada y me encantó.", ["si el ano pasado fui a granada y me encanto", "si fui a granada el ano pasado", "si visite granada el ano pasado y me gusto mucho"], "«Sí, el año pasado fui a Granada y me encantó.»", "«Sí, el año pasado fui a Granada y me encantó.»", { en: "Closed time («el año pasado») requires indefinido «fui».", ar: "الزمن المغلق («العام الماضي») يتطلب الماضي البسيط «fui»." }),
      tutor("¿Y qué hiciste este fin de semana?", "وماذا فعلت في عطلة نهاية الأسبوع هذه؟", "And what did you do this weekend?"),
      you("Say you visited your cousins and ate paella.", "قل إنك زرت أبناء عمك وأكلت بايّا.", "Visité a mis primos y comimos paella.", ["visite a mis primos y comimos paella", "el sabado visite a mis primos y comimos paella", "visite a mi familia y comi paella"], "«Visité a mis primos y comimos paella.»", "«Visité a mis primos y comimos paella.»"),
      tutor("¿Y hoy qué tal? ¿Has estudiado ya para la tarea?", "وما أخبار اليوم؟ هل درست بالفعل للمهمة؟", "And how about today? Have you studied for the task yet?"),
      you("Say this morning you have already reviewed the vocabulary.", "قل إنك راجعت المفردات بالفعل هذا الصباح.", "Sí, esta mañana ya he repasado el vocabulario.", ["si esta mañana ya he repasado el vocabulario", "si esta manana ya he repasado el vocabulario", "ya he estudiado esta manana"], "«Sí, esta mañana ya he repasado el vocabulario.»", "«Sí, esta mañana ya he repasado el vocabulario.»"),
      tutor("¡Qué aplicado! ¿Vamos a tomar algo después de clase?", "يا لك من مجتهد! هل نخرج لشرب شيء بعد الحصة؟", "How diligent! Shall we grab a drink after class?"),
      you("Accept and say you feel like going at six.", "اقبل وقل إنك ترغب في اللقاء الساعة السادسة.", "¡Me apetece! ¿Quedamos a las seis?", ["me apetece quedamos a las seis", "si claro quedamos a las seis", "vale quedamos a las seis"], "«¡Me apetece! ¿Quedamos a las seis?»", "«¡Me apetece! ¿Quedamos a las seis?»"),
      tutor("Estupendo. ¿Y este sábado qué vas a hacer?", "رائع. وماذا ستفعل هذا السبت؟", "Awesome. And what are you going to do this Saturday?"),
      you("Say you are going to the beach if the weather is nice.", "قل إنك ستذهب للشاطئ إذا كان الطقس لطيفاً.", "Voy a ir a la playa si hace buen tiempo.", ["voy a ir a la playa si hace buen tiempo", "ire a la playa si hace sol", "voy a la playa si hace buen tiempo"], "«Voy a ir a la playa si hace buen tiempo.»", "«Voy a ir a la playa si hace buen tiempo.»"),
    ],
    keyPhrases: [
      { es: "El año pasado fui a…", ar: "في العام الماضي ذهبت إلى…", en: "Last year I went to…" },
      { es: "Esta mañana ya he repasado…", ar: "هذا الصباح راجعت بالفعل…", en: "This morning I have already reviewed…" },
      { es: "¿Quedamos a las seis?", ar: "هل نلتقي في السادسة؟", en: "Shall we meet at six?" },
    ],
  },
  {
    id: "ave-a2-compras", level: "A2", icon: "🛍️", minutes: 7,
    situationEn: "AVE A2.1 T2: Shopping, sizes & returns", situationAr: "AVE A2.1 م2: التسوق والمقاسات والاستبدال",
    settingEn: "At a clothes and shoe shop exchanging an item and comparing options.", settingAr: "في متجر ملابس وأحذية لاستبدال قطعة والمقارنة بين الخيارات.",
    goalEn: "Use «quedar», comparatives and direct object pronouns.", goalAr: "استخدم «quedar» والمقارنة وضمائر المفعول المباشر.",
    turns: [
      tutor("Hola, ¿en qué le puedo ayudar hoy?", "مرحباً، كيف يمكنني مساعدتك اليوم؟", "Hello, how can I help you today?"),
      you("Say you want to return these shoes because they are tight.", "قل إنك تريد إرجاع هذا الحذاء لأنه ضيق.", "Quisiera devolver estos zapatos; me quedan estrechos.", ["quisiera devolver estos zapatos me quedan estrechos", "quiero devolver estos zapatos me aprietan", "vengo a devolver los zapatos porque son pequenos"], "«Quisiera devolver estos zapatos; me quedan estrechos.»", "«Quisiera devolver estos zapatos; me quedan estrechos.»"),
      tutor("¿Tiene el tique de compra? ¿Prefiere otra talla?", "هل معك إيصال الشراء؟ هل تفضل مقاساً آخر؟", "Do you have the receipt? Would you prefer another size?"),
      you("Show the receipt and ask to exchange them for a larger size.", "أظهر الإيصال واطلب استبداله بمقاس أكبر.", "Aquí lo tiene. ¿Podría cambiarlos por un número más grande?", ["aqui lo tiene podria cambiarlos por un numero mas grande", "si aqui esta puede cambiarlos por una talla mas grande", "tengo el tique quiero cambiarlos por un numero mayor"], "«Aquí lo tiene. ¿Podría cambiarlos por un número más grande?»", "«Aquí lo tiene. ¿Podría cambiarlos por un número más grande?»"),
      tutor("Claro, tenemos el 43 y también este modelo de piel que es mejor.", "بالطبع، لدينا 43 ولدينا أيضاً هذا الموديل الجلدي وهو أفضل.", "Of course, we have 43 and also this leather model which is better."),
      you("Ask if it is as comfortable as the other one and try it on.", "اسأل هل هو مريح مثل الآخر وقل إنك ستقيسه.", "¿Es tan cómodo como el otro? Me los pruebo.", ["es tan comodo como el otro me los pruebo", "es igual de comodo me lo pruebo", "donde esta el probador me los pruebo"], "«¿Es tan cómodo como el otro? Me los pruebo.»", "«¿Es tan cómodo como el otro? Me los pruebo.»"),
      tutor("¡Le quedan perfectos! ¿Se los lleva?", "تبدو مناسبة تماماً عليك! هل ستأخذها؟", "They fit you perfectly! Are you taking them?"),
      you("Confirm you will take them and ask if you can pay by card.", "أكّد أنك ستأخذها واسأل عن الدفع بالبطاقة.", "Sí, me los llevo. ¿Puedo pagar con tarjeta?", ["si me los llevo puedo pagar con tarjeta", "si me los llevo pago con tarjeta", "me los llevo aceptan tarjeta"], "«Sí, me los llevo. ¿Puedo pagar con tarjeta?»", "«Sí, me los llevo. ¿Puedo pagar con tarjeta?»"),
    ],
    keyPhrases: [
      { es: "Me quedan estrechos.", ar: "إنها ضيقة عليّ.", en: "They are tight on me." },
      { es: "¿Podría cambiarlos por…?", ar: "هل يمكن استبدالها بـ…؟", en: "Could I exchange them for…?" },
      { es: "Me los llevo.", ar: "سآخذها.", en: "I'll take them." },
    ],
  },
  {
    id: "ave-a2-viajes-alojamiento", level: "A2", icon: "🏠", minutes: 9,
    situationEn: "AVE A2.2 T4: Travel, viewing a flat & rules", situationAr: "AVE A2.2 م4: السفر ومعاينة السكن وقواعد التعايش",
    settingEn: "Inspecting a flat to rent for a study stay and clarifying bills and house rules.", settingAr: "معاينة شقة للإيجار لفترة دراسة والاستفسار عن الفواتير والقواعد.",
    goalEn: "Ask about utilities, deposit, rules («se puede / hay que») and describe past flats.", goalAr: "اسأل عن الفواتير والتأمين والقواعد وصف سكنك السابق.",
    turns: [
      tutor("Pase, este es el salón. ¿Qué le parece?", "تفضل، هذا الصالون. ما رأيك فيه؟", "Come in, this is the living room. What do you think?"),
      you("Say it is brighter than your old flat and ask the size.", "قل إنها أكثر إشراقاً من شقتك القديمة واسأل عن المساحة.", "Es más luminoso que mi antiguo piso. ¿Cuántos metros tiene?", ["es mas luminoso que mi antiguo piso cuantos metros tiene", "se ve muy luminoso cuantos metros cuadrados tiene", "es muy luminoso que tamano tiene"], "«Es más luminoso que mi antiguo piso. ¿Cuántos metros tiene?»", "«Es más luminoso que mi antiguo piso. ¿Cuántos metros tiene?»"),
      tutor("Tiene ochenta metros. Antes vivía aquí una familia muy tranquila.", "مساحتها ثمانون متراً. سابقاً كانت تعيش هنا عائلة هادئة جداً.", "It's eighty square metres. Before, a very quiet family used to live here."),
      you("Ask whether bills are included and how many months' deposit are required.", "اسأل هل الفواتير مشمولة وكم شهر تأمين مطلوب.", "¿Los gastos están incluidos y cuántos meses de fianza piden?", ["los gastos estan incluidos y cuantos meses de fianza piden", "estan incluidos los gastos cuanta fianza hay que pagar", "incluye los gastos y cuantos meses de fianza son"], "«¿Los gastos están incluidos y cuántos meses de fianza piden?»", "«¿Los gastos están incluidos y cuántos meses de fianza piden?»"),
      tutor("El agua está incluida; la luz aparte, y son dos meses de fianza.", "الماء مشمول؛ والكهرباء منفصلة، والتأمين شهران.", "Water is included; electricity is separate, and it's two months' deposit."),
      you("Ask whether pets or bicycles are allowed in the building.", "اسأل هل يُسمح بالحيوانات الأليفة أو الدراجات في المبنى.", "¿Se pueden tener bicicletas o mascotas en el edificio?", ["se pueden tener bicicletas o mascotas en el edificio", "esta permitido tener bicicleta", "se puede dejar la bici aqui"], "«¿Se pueden tener bicicletas o mascotas?»", "«¿Se pueden tener bicicletas o mascotas?»"),
      tutor("Bicicletas sí en el patio, pero no se permiten fiestas después de las diez.", "الدراجات نعم في الفناء، لكن لا يُسمح بالحفلات بعد العاشرة.", "Bicycles yes in the patio, but parties aren't allowed after ten."),
      you("Say you agree with the rules and ask if you can move in next month.", "قل إنك موافق على القواعد واسأل هل يمكنك الانتقال الشهر القادم.", "Perfecto, respeto las normas. ¿Podría entrar el mes que viene?", ["perfecto respeto las normas podria entrar el mes que viene", "de acuerdo puedo mudarme el proximo mes", "esta bien podria entrar a vivir el mes que viene"], "«Perfecto, respeto las normas. ¿Podría entrar el mes que viene?»", "«Perfecto, respeto las normas. ¿Podría entrar el mes que viene?»"),
    ],
    keyPhrases: [
      { es: "¿Los gastos están incluidos?", ar: "هل الفواتير مشمولة؟", en: "Are utilities included?" },
      { es: "¿Cuántos meses de fianza?", ar: "كم شهر تأمين؟", en: "How many months' deposit?" },
      { es: "¿Está permitido…?", ar: "هل يُسمح بـ…؟", en: "Is … allowed?" },
    ],
  },
  {
    id: "ave-a2-salud-sentimientos", level: "A2", icon: "🩺", minutes: 8,
    situationEn: "AVE A2.2 T5–T6: Feelings, opinions & doctor's visit", situationAr: "AVE A2.2 م5–6: المشاعر والآراء واستشارة الطبيب",
    settingEn: "Visiting a clinic before a trip and sharing how you feel.", settingAr: "زيارة عيادة قبل السفر والتعبير عن الأعراض والمشاعر.",
    goalEn: "Describe aches with «doler», feelings and understand imperative advice.", goalAr: "صِف الألم بـ «doler» والمشاعر وافهم النصائح بصيغة الأمر.",
    turns: [
      tutor("Buenos días, ¿qué le pasa hoy?", "صباح الخير، ممّ تشكو اليوم؟", "Good morning, what brings you in?"),
      you("Say your throat hurts and you have had a fever since last night.", "قل إن حلقك يؤلمك ولديك حمى منذ الليلة الماضية.", "Me duele la garganta y tengo fiebre desde anoche.", ["me duele la garganta y tengo fiebre desde anoche", "me duele la garganta y tengo fiebre", "tengo dolor de garganta y fiebre desde ayer"], "«Me duele la garganta y tengo fiebre desde anoche.»", "«Me duele la garganta y tengo fiebre desde anoche.»", { en: "Use the definite article «la garganta», not «mi garganta».", ar: "استخدم أداة التعريف «la garganta» بدلاً من صفة الملكية." }),
      tutor("¿Cómo se encuentra de ánimo? ¿Está preocupado por su viaje?", "كيف حالك المعنوية؟ هل أنت قلق بشأن سفرك؟", "How are you feeling emotionally? Are you worried about your trip?"),
      you("Say you are a bit nervous because you fly on Friday.", "قل إنك متوتر قليلاً لأن رحلتك يوم الجمعة.", "Me pongo un poco nervioso porque vuelo el viernes.", ["me pongo un poco nervioso porque vuelo el viernes", "estoy un poco nervioso por el vuelo del viernes", "me da miedo no estar bien para el viernes"], "«Me pongo un poco nervioso porque vuelo el viernes.»", "«Me pongo un poco nervioso porque vuelo el viernes.»"),
      tutor("No se preocupe, es un resfriado leve. Tome este jarabe y descanse hoy.", "لا تقلق، إنها نزلة برد خفيفة. تناول هذا الشراب واسترح اليوم.", "Don't worry, it's a mild cold. Take this syrup and rest today."),
      you("Ask how often you should take it and whether you can travel.", "اسأل كل كم ساعة تتناوله وهل يمكنك السفر.", "¿Cada cuánto debo tomarlo y puedo viajar el viernes?", ["cada cuanto debo tomarlo y puedo viajar el viernes", "cada cuantas horas lo tomo y puedo volar", "como debo tomarlo puedo viajar"], "«¿Cada cuánto debo tomarlo y puedo viajar?»", "«¿Cada cuánto debo tomarlo y puedo viajar?»"),
      tutor("Una cucharada cada ocho horas; si descansa hoy, el viernes viajará sin problema.", "ملعقة كل ثماني ساعات؛ إذا استرحت اليوم فستسافر الجمعة دون مشكلة.", "One spoon every eight hours; if you rest today, on Friday you'll travel fine."),
      you("Thank the doctor and say you feel calmer now.", "اشكر الطبيب وقل إنك تشعر بهدوء أكثر الآن.", "Muchas gracias, doctora. Ahora me siento más tranquilo.", ["muchas gracias doctora ahora me siento mas tranquilo", "gracias me quedo mas tranquilo", "muchas gracias ya estoy mas tranquila"], "«Muchas gracias. Ahora me siento más tranquilo.»", "«Muchas gracias. Ahora me siento más tranquilo.»"),
    ],
    keyPhrases: [
      { es: "Me duele la garganta.", ar: "حلقي يؤلمني.", en: "My throat hurts." },
      { es: "Me pongo un poco nervioso.", ar: "أتوتر قليلاً.", en: "I get a bit nervous." },
      { es: "¿Cada cuánto debo tomarlo?", ar: "كل كم ساعة يجب أن أتناوله؟", en: "How often should I take it?" },
    ],
  },

  // ===================== B1 (AVE B1.1 – B1.4) =====================
  {
    id: "ave-b1-encuentros-cambios", level: "B1", icon: "🤝", minutes: 9,
    situationEn: "AVE B1.1 T1–T3: Encounters, habits & life stories", situationAr: "AVE B1.1 م1–3: اللقاءات والتحولات وسرد القصص",
    settingEn: "Running into an old friend at a language meetup in Seville.", settingAr: "مقابلة صديق قديم في لقاء تبادل لغوي بإشبيلية.",
    goalEn: "Contrast past/present habits, tell a short anecdote and make future guesses.", goalAr: "قارن العادات، واحكِ قصة قصيرة، وقدّم افتراضاً عن الحاضر أو المستقبل.",
    turns: [
      tutor("¡Qué casualidad encontrarte aquí! ¿Cuánto tiempo llevas viviendo en Sevilla?", "يا لها من صدفة! منذ متى وأنت تعيش في إشبيلية؟", "What a coincidence running into you here! How long have you been living in Seville?"),
      you("Say you moved for work and have been living here for two years.", "قل إنك انتقلت للعمل وتعيش هنا منذ سنتين.", "Me mudé por trabajo y llevo dos años viviendo aquí.", ["me mude por trabajo y llevo dos anos viviendo aqui", "llevo dos anos viviendo aqui por trabajo", "vine por trabajo hace dos anos y sigo aqui"], "«Me mudé por trabajo y llevo dos años viviendo aquí.»", "«Me mudé por trabajo y llevo dos años viviendo aquí.»"),
      tutor("¿Ha cambiado mucho tu rutina desde entonces?", "هل تغير روتينك كثيراً منذ ذلك الحين؟", "Has your routine changed much since then?"),
      you("Say before you used to drive, and now you usually go by bike.", "قل إنك سابقاً كنت تقود السيارة، والآن تعتاد ركوب الدراجة.", "Antes solía ir en coche, pero ahora suelo moverme en bici.", ["antes solia ir en coche pero ahora suelo moverme en bici", "antes iba en coche ahora suelo usar la bici", "deje el coche y ahora voy en bici"], "«Antes solía ir en coche, pero ahora suelo moverme en bici.»", "«Antes solía ir en coche, pero ahora suelo moverme en bici.»"),
      tutor("¡Qué buen cambio! ¿Y qué pasó ayer que llegaste tarde al grupo?", "يا له من تغيير جميل! وماذا حدث أمس حتى تأخرت عن المجموعة؟", "What a great change! And what happened yesterday that made you late?"),
      you("Say when you arrived at the station, the train had already left.", "قل إنه عندما وصلت إلى المحطة كان القطار قد غادر بالفعل.", "Cuando llegué a la estación, el tren ya había salido.", ["cuando llegue a la estacion el tren ya habia salido", "llegue a la estacion pero el tren ya habia partido", "el tren ya habia salido cuando llegue"], "«Cuando llegué a la estación, el tren ya había salido.»", "«Cuando llegué a la estación, el tren ya había salido.»", { en: "Use pluscuamperfecto («había salido») for the action prior to «llegué».", ar: "استخدم الماضي الأسبق («había salido») للحدث الأقدم من «llegué»." }),
      tutor("Vaya mala suerte. Oye, ¿vendrá Pablo hoy también?", "يا لسوء الحظ. هل سيأتي بابلو اليوم أيضاً؟", "What bad luck. Hey, will Pablo come today too?"),
      you("Guess using future probability that he must still be working.", "خمّن بصيغة المستقبل الاحتمالي أنه لعله ما زال يعمل.", "No lo sé, estará terminando un informe todavía.", ["no lo se estara terminando un informe todavia", "estara trabajando aun", "seguramente vendra luego estara ocupado"], "«No lo sé, estará terminando un informe.»", "«No lo sé, estará terminando un informe.»"),
    ],
    keyPhrases: [
      { es: "Llevo dos años viviendo aquí.", ar: "أعيش هنا منذ سنتين.", en: "I've been living here for two years." },
      { es: "Antes solía…, pero ahora suelo…", ar: "سابقاً كنت أعتاد… أما الآن…", en: "Before I used to…, now I usually…" },
      { es: "Cuando llegué, ya había salido.", ar: "عندما وصلت، كان قد غادر بالفعل.", en: "When I arrived, it had already left." },
    ],
  },
  {
    id: "ave-b1-vivienda-viajes", level: "B1", icon: "✈️", minutes: 10,
    situationEn: "AVE B1.2 T4–T6: Travel claims & tourist services", situationAr: "AVE B1.2 م4–6: السكن والرحلات والشكاوى السياحية",
    settingEn: "At the airport passenger desk after a cancelled connecting flight and delayed bag.", settingAr: "عند مكتب خدمة الركاب في المطار بعد إلغاء رحلة الترانزيت وتأخر الحقيبة.",
    goalEn: "File a claim, ask about hotel coverage and use «en cuanto + subjuntivo».", goalAr: "قدّم بلاغاً، واسأل عن تغطية الفندق، واستخدم «en cuanto + التزامي».",
    turns: [
      tutor("Buenos días, mostrador de atención al pasajero. ¿En qué puedo ayudarle?", "صباح الخير، مكتب خدمة المسافرين. كيف أساعدك؟", "Good morning, passenger service desk. How can I help?"),
      you("Explain that your connecting flight was cancelled and your bag hasn't arrived.", "اشرح أن رحلة الترانزيت أُلغيت وأن حقيبتك لم تصل.", "Mi vuelo de conexión ha sido cancelado y mi maleta no aparece.", ["mi vuelo de conexion ha sido cancelado y mi maleta no aparece", "cancelaron mi vuelo y perdi mi equipaje", "mi vuelo fue cancelado y no sale mi maleta"], "«Mi vuelo de conexión ha sido cancelado y mi maleta no aparece.»", "«Mi vuelo de conexión ha sido cancelado y mi maleta no aparece.»"),
      tutor("Lo siento mucho. Tenemos otro vuelo esta noche. ¿Quiere abrir una reclamación?", "آسف جداً. لدينا رحلة أخرى الليلة. هل تريد فتح بلاغ؟", "I'm very sorry. We have another flight tonight. Would you like to file a claim?"),
      you("Say yes and ask who covers the hotel while you wait.", "قل نعم واسأل من يتحمل تكلفة الفندق أثناء الانتظار.", "Sí, por favor. ¿Quién se hace cargo del hotel mientras espero?", ["si por favor quien se hace cargo del hotel mientras espero", "si quien paga el hotel", "si abrimos reclamacion quien cubre el alojamiento"], "«Sí. ¿Quién se hace cargo del hotel?»", "«Sí. ¿Quién se hace cargo del hotel?»"),
      tutor("La aerolínea cubre la noche y la cena. ¿Dónde nos ponemos en contacto cuando llegue su maleta?", "الشركة تغطي المبيت والعشاء. كيف نتواصل معك عند وصول حقيبتك؟", "The airline covers the night and dinner. How do we reach you when your bag arrives?"),
      you("Say as soon as they locate it, please send it to the hotel.", "قل إنه بمجرد تحديد مكانها، يرجى إرسالها إلى الفندق.", "En cuanto la localicen, por favor envíenla al hotel.", ["en cuanto la localicen por favor envienla al hotel", "cuando la encuentren mandenmela al hotel", "en cuanto aparezca envienla al hotel"], "«En cuanto la localicen, envíenla al hotel.»", "«En cuanto la localicen, envíenla al hotel.»", { en: "«En cuanto + subjunctive» for future actions.", ar: "«En cuanto + التزامي» للأحداث المستقبلية." }),
      tutor("Por supuesto. Aquí tiene el justificante sellado.", "بالتأكيد. تفضل الإثبات المختوم.", "Of course. Here is the stamped receipt."),
      you("Thank them and ask whether you can request compensation too.", "اشكرهم واسأل هل يمكنك طلب تعويض أيضاً.", "Gracias. ¿Puedo solicitar también una compensación?", ["gracias puedo solicitar tambien una compensacion", "muchas gracias puedo reclamar compensacion", "gracias tengo derecho a reembolso"], "«Gracias. ¿Puedo solicitar también una compensación?»", "«Gracias. ¿Puedo solicitar también una compensación?»"),
    ],
    keyPhrases: [
      { es: "Mi vuelo de conexión ha sido cancelado.", ar: "أُلغيت رحلة الربط الخاصة بي.", en: "My connecting flight was cancelled." },
      { es: "¿Quién se hace cargo de…?", ar: "من يتحمّل…؟", en: "Who covers…?" },
      { es: "En cuanto la localicen…", ar: "بمجرد العثور عليها…", en: "As soon as you locate it…" },
    ],
  },
  {
    id: "ave-b1-mercado-laboral", level: "B1", icon: "💼", minutes: 10,
    situationEn: "AVE B1.3 T7–T9: Job interview & cultural exchange", situationAr: "AVE B1.3 م7–9: مقابلة عمل في شركة دولية",
    settingEn: "An interview for a cultural projects coordinator role in Madrid/Latin America.", settingAr: "مقابلة لوظيفة منسّق مشاريع ثقافية.",
    goalEn: "Present strengths, state conditions («siempre que») and express informed views.", goalAr: "اعرض مهاراتك وضع شروطاً مهنية بـ «siempre que».",
    turns: [
      tutor("Gracias por venir. Hábleme de su trayectoria y puntos fuertes.", "شكرًا لمجيئك. حدثني عن مسيرتك ونقاط قوتك.", "Thanks for coming. Tell me about your background and strengths."),
      you("Say you have coordinated teams for four years and adapt quickly.", "قل إنك نسّقت فرقاً لأربع سنوات وتتكيف بسرعة.", "Llevo cuatro años coordinando equipos y me adapto rápido a los cambios.", ["llevo cuatro anos coordinando equipos y me adapto rapido", "tengo cuatro anos de experiencia y me adapto rapido", "llevo 4 anos coordinando proyectos y trabajo bien bajo presion"], "«Llevo cuatro años coordinando equipos y me adapto rápido.»", "«Llevo cuatro años coordinando equipos y me adapto rápido.»"),
      tutor("¿Qué opina del poder de las redes y la publicidad en proyectos culturales?", "ما رأيك في قوة الشبكات والإعلان في المشاريع الثقافية؟", "What do you think of social media and advertising in cultural projects?"),
      you("Say you don't think exaggerated ads work; honesty builds trust.", "قل إنك لا تعتقد أن الإعلانات المبالغة تنجح؛ الصدق يبني الثقة.", "No creo que funcione la publicidad exagerada; la transparencia genera confianza.", ["no creo que funcione la publicidad exagerada", "no pienso que los anuncios irreales funcionen", "dudo que funcione exagerar en publicidad"], "«No creo que funcione la publicidad exagerada.»", "«No creo que funcione la publicidad exagerada.»"),
      tutor("De acuerdo. ¿Aceptaría viajar entre España y México cada trimestre?", "حسناً. هل تقبل السفر بين إسبانيا والمكسيك كل ربع سنة؟", "Agreed. Would you accept travelling between Spain and Mexico each quarter?"),
      you("Accept provided trips are planned in advance.", "اقبل شريطة التخطيط للرحلات مسبقاً.", "Sí, siempre que los viajes se planifiquen con antelación.", ["si siempre que los viajes se planifiquen con antelacion", "acepto siempre que me avisen antes", "si a condicion de que se planifique con tiempo"], "«Sí, siempre que los viajes se planifiquen con antelación.»", "«Sí, siempre que los viajes se planifiquen con antelación.»"),
      tutor("¿Tiene alguna pregunta sobre el puesto?", "هل لديك أي سؤال حول المنصب؟", "Do you have any questions about the role?"),
      you("Ask how success is measured in the first three months.", "اسأل كيف يُقاس النجاح في أول ثلاثة أشهر.", "¿Cómo se evalúa el desempeño en los primeros tres meses?", ["como se evalua el desempeno en los primeros tres meses", "como se mide el exito en los primeros meses", "que esperan lograr en tres meses"], "«¿Cómo se evalúa el desempeño en los primeros tres meses?»", "«¿Cómo se evalúa el desempeño en los primeros tres meses?»"),
      tutor("Con objetivos claros y revisiones mensuales. ¿Cuándo podría incorporarse?", "بأهداف واضحة ومراجعات شهرية. متى يمكنك الالتحاق بالعمل؟", "With clear goals and monthly check-ins. When could you start?"),
      you("Say you are available starting next month.", "قل إنك متاح ابتداءً من الشهر القادم.", "Estoy disponible para incorporarme el mes que viene.", ["estoy disponible para incorporarme el mes que viene", "puedo empezar el proximo mes", "estoy disponible desde el mes que viene"], "«Estoy disponible para incorporarme el mes que viene.»", "«Estoy disponible para incorporarme el mes que viene.»"),
    ],
    keyPhrases: [
      { es: "No creo que funcione…", ar: "لا أعتقد أن… ينجح", en: "I don't think … works" },
      { es: "Siempre que se planifique con antelación", ar: "شريطة التخطيط مسبقاً", en: "Provided it is planned in advance" },
      { es: "¿Cómo se evalúa el desempeño?", ar: "كيف يُقيّم الأداء؟", en: "How is performance evaluated?" },
    ],
  },
  {
    id: "ave-b1-protocolo-ecologia", level: "B1", icon: "🌱", minutes: 9,
    situationEn: "AVE B1.4 T10–T12: Protocol, ecology & learning", situationAr: "AVE B1.4 م10–12: البروتوكول والبيئة وتعلّم اللغات",
    settingEn: "Rescheduling an appointment politely and discussing a green initiative.", settingAr: "تأجيل موعد رسمي بلباقة ومناقشة مبادرة بيئية.",
    goalEn: "Use courtesy conditionals, probability («puede que») and learning reflections.", goalAr: "استخدم الشرطي للّباقة والاحتمال بـ «puede que».",
    turns: [
      tutor("Secretaría del Instituto Cervantes, buenos días.", "أمانة معهد سرفانتس، صباح الخير.", "Instituto Cervantes Secretariat, good morning."),
      you("Say you are calling to reschedule Thursday's appointment and apologize.", "قل إنك تتصل لتأجيل موعد الخميس واعتذر عن الإزعاج.", "Llamo para cambiar mi cita del jueves. Disculpe las molestias.", ["llamo para cambiar mi cita del jueves disculpe las molestias", "queria aplazar mi cita del jueves siento el cambio", "llamo para modificar la cita del jueves perdon"], "«Llamo para cambiar mi cita del jueves. Disculpe las molestias.»", "«Llamo para cambiar mi cita del jueves. Disculpe las molestias.»"),
      tutor("Sin problema. ¿Le vendría bien el lunes por la mañana?", "لا مشكلة. هل يناسبك الاثنين صباحاً؟", "No problem. Would Monday morning suit you?"),
      you("Say Monday suits you well and ask for email confirmation.", "قل إن الاثنين يناسبك تماماً واطلب تأكيداً بالبريد.", "El lunes me viene perfecto. ¿Me lo podría confirmar por correo?", ["el lunes me viene perfecto me lo podria confirmar por correo", "si me viene bien podrian enviarme un correo", "perfecto el lunes me lo confirman por email"], "«El lunes me viene perfecto. ¿Me lo podría confirmar por correo?»", "«El lunes me viene perfecto. ¿Me lo podría confirmar por correo?»"),
      tutor("Hecho. Por cierto, ¿vendrá al taller sobre ciudades sostenibles?", "تم. بالمناسبة، هل ستحضر ورشة المدن المستدامة؟", "Done. By the way, will you attend the sustainable cities workshop?"),
      you("Say it's likely you will go because pollution worries you.", "قل إنه من المحتمل أن تذهب لأن التلوث يقلقك.", "Es probable que vaya porque me preocupa la contaminación.", ["es probable que vaya porque me preocupa la contaminacion", "puede que vaya me preocupa el medio ambiente", "si es probable que asista"], "«Es probable que vaya porque me preocupa la contaminación.»", "«Es probable que vaya porque me preocupa la contaminación.»"),
      tutor("¿Y qué tal su grupo de español? ¿Le ayuda a soltarse?", "وما أخبار مجموعتك في الإسبانية؟ هل تساعدك على الانطلاق؟", "And how is your Spanish group? Does it help you loosen up?"),
      you("Say it is super useful and losing fear of mistakes is key.", "قل إنها مفيدة للغاية وإن كسر الخوف من الخطأ أساسي.", "Es utilísimo y perder el miedo a equivocarse resulta clave.", ["es utilisimo y perder el miedo a equivocarse es clave", "me ayuda muchisimo no tener miedo al error", "es muy util practicar sin miedo"], "«Es utilísimo y perder el miedo a equivocarse resulta clave.»", "«Es utilísimo y perder el miedo a equivocarse resulta clave.»"),
    ],
    keyPhrases: [
      { es: "Disculpe las molestias.", ar: "أعتذر عن الإزعاج.", en: "Sorry for the inconvenience." },
      { es: "El lunes me viene perfecto.", ar: "الاثنين يناسبني تماماً.", en: "Monday suits me perfectly." },
      { es: "Es probable que vaya.", ar: "من المحتمل أن أذهب.", en: "I'm likely to go." },
    ],
  },

  // ===================== B2 (AVE B2.1 – B2.4) =====================
  {
    id: "ave-b2-nos-conocemos", level: "B2", icon: "🧭", minutes: 10,
    situationEn: "AVE B2.1 T1–T3: Character, memories & future plans", situationAr: "AVE B2.1 م1–3: الشخصية والذكريات والمشاريع المستقبلية",
    settingEn: "Discussing a mentor's life path and your upcoming consultancy project.", settingAr: "الحديث عن مسيرة مرشدك ومشروعك المستقبلي رغم العقبات.",
    goalEn: "Describe character, react to past events (imp. subj.) and use «aunque».", goalAr: "صِف الطباع، وتفاعل مع الماضي، واستخدم «aunque» بنوعيها.",
    turns: [
      tutor("¿A quién dirías que te pareces más en tu forma de trabajar?", "بمن تقول إنك تشبه أكثر في أسلوب عملك؟", "Who would you say you resemble most in how you work?"),
      you("Say you got your mother's tenacity and are very resourceful.", "قل إنك ورثت مثابرة والدتك وإنك عملي وحلّال للمشكلات.", "He sacado la tenacidad de mi madre y soy bastante resolutivo.", ["he sacado la tenacidad de mi madre y soy bastante resolutivo", "me parezco a mi madre en la tenacidad", "saque la constancia de mi madre"], "«He sacado la tenacidad de mi madre y soy bastante resolutivo.»", "«He sacado la tenacidad de mi madre y soy bastante resolutivo.»"),
      tutor("En los noventa me dio mucha pena que cerraran aquel centro cultural donde estudiábamos.", "في التسعينيات أحزنني جداً إغلاق ذلك المركز الثقافي الذي كنا ندرس فيه.", "In the nineties it saddened me that they closed the cultural centre where we studied."),
      you("Say it also surprised you that they did not preserve the building.", "قل إنه أدهشك أيضاً أنهم لم يحافظوا على المبنى.", "A mí también me extrañó que no conservaran el edificio.", ["a mi tambien me extrano que no conservaran el edificio", "si me sorprendio que cerraran un lugar tan valioso", "me dio rabia que no lo conservaran"], "«A mí también me extrañó que no conservaran el edificio.»", "«A mí también me extrañó que no conservaran el edificio.»"),
      tutor("Bueno, mirando hacia delante, ¿lanzarás tu proyecto el año que viene?", "حسناً، بالنظر للأمام، هل ستطلق مشروعك العام القادم؟", "Well, looking ahead, will you launch your project next year?"),
      you("Say even if the beginning is demanding, you won't give up.", "قل إنه حتى لو كانت البداية شاقة فلن تستسلم.", "Aunque el principio sea exigente, no pienso rendirme.", ["aunque el principio sea exigente no pienso rendirme", "aunque cueste trabajo seguire adelante", "a pesar de que sea dificil lo intentare"], "«Aunque el principio sea exigente, no pienso rendirme.»", "«Aunque el principio sea exigente, no pienso rendirme.»"),
      tutor("¿Y para diciembre qué esperas haber conseguido?", "وبحلول ديسمبر ماذا تأمل أن تكون قد أنجزت؟", "And by December what do you hope to have achieved?"),
      you("Say by then you will have signed your first three clients.", "قل إنه بحلول ذلك الوقت ستكون قد وقّعت مع أول ثلاثة عملاء.", "Para entonces ya habré firmado con mis tres primeros clientes.", ["para entonces ya habre firmado con mis tres primeros clientes", "para diciembre habre lanzado la web y los primeros clientes", "dentro de un ano habre consolidado el proyecto"], "«Para entonces ya habré firmado con mis tres primeros clientes.»", "«Para entonces ya habré firmado con mis tres primeros clientes.»"),
    ],
    keyPhrases: [
      { es: "Me extrañó que no lo conservaran.", ar: "أدهشني أنهم لم يحافظوا عليه.", en: "It surprised me they didn't preserve it." },
      { es: "Aunque el principio sea exigente…", ar: "حتى لو كانت البداية شاقة…", en: "Even if the beginning is demanding…" },
      { es: "Para entonces ya habré…", ar: "بحلول ذلك الوقت سأكون قد…", en: "By then I will have…" },
    ],
  },
  {
    id: "ave-b2-debate-opinion", level: "B2", icon: "🗣️", minutes: 11,
    situationEn: "AVE B2.2 T4–T6: Urban life, debate & hypotheses", situationAr: "AVE B2.2 م4–6: المدن والنقاش حول العمل والفرضيات",
    settingEn: "Debating remote work, urban growth and an unexpected team delay.", settingAr: "مناظرة حول العمل عن بُعد ونمو المدن وتأخر مفاجئ.",
    goalEn: "Concede, counter with connectors and formulate past/present hypotheses.", goalAr: "استدرك، وناقِض بأدوات الربط، وصُغ فرضيات.",
    turns: [
      tutor("Creo que el teletrabajo destruye la cohesión de los equipos nuevos.", "أعتقد أن العمل عن بُعد يدمّر تماسك الفرق الجديدة.", "I think remote work destroys cohesion in new teams."),
      you("Acknowledge the stance, then counter with «no obstante» and data.", "اعترف بالموقف ثم اعترض بـ «no obstante» والبيانات.", "Entiendo tu postura; no obstante, los datos respaldan el modelo híbrido.", ["entiendo tu postura no obstante los datos respaldan el modelo hibrido", "entiendo tu postura pero los datos muestran otra cosa", "comprendo tu punto sin embargo la gestion importa mas"], "«Entiendo tu postura; no obstante, los datos respaldan el modelo híbrido.»", "«Entiendo tu postura; no obstante, los datos respaldan el modelo híbrido.»"),
      tutor("Aun así, el centro urbano se ha vuelto cada vez más caro.", "مع ذلك، أصبح وسط المدينة أغلى فأغلى.", "Even so, the city centre has become more and more expensive."),
      you("Agree and note that outer districts are gradually transforming.", "وافق وأشر إلى أن الضواحي تتحول تدريجياً.", "Cierto, y a medida que sube el alquiler, la periferia se va transformando.", ["cierto y a medida que sube el alquiler la periferia se va transformando", "tienes razon la ciudad va cambiando poco a poco", "por eso mucha gente busca lugares mas tranquilos"], "«Cierto, y a medida que sube el alquiler, la periferia se va transformando.»", "«Cierto, y a medida que sube el alquiler, la periferia se va transformando.»"),
      tutor("Qué raro, Sofía no se conectó aún. ¿Qué habrá pasado?", "غريب، صوفيا لم تتصل بعد. ماذا تُرى حدث؟", "Strange, Sofía hasn't joined yet. What could have happened?"),
      you("Hypothesize using «debe de haber» or «tal vez haya».", "خمّن مستخدماً «debe de haber» أو «tal vez haya».", "Debe de haber tenido un atasco o tal vez haya perdido el tren.", ["debe de haber tenido un atasco o tal vez haya perdido el tren", "tal vez haya tenido un problema de conexion", "habra olvidado el cambio de hora"], "«Debe de haber tenido un atasco o tal vez haya perdido el tren.»", "«Debe de haber tenido un atasco o tal vez haya perdido el tren.»"),
      tutor("Propongo presentar la propuesta híbrida a dirección mañana.", "أقترح عرض المقترح الهجين على الإدارة غداً.", "I propose presenting the hybrid proposal to management tomorrow."),
      you("Agree and summarize the shared position.", "وافق ولخّص الموقف المشترك.", "En definitiva, combinamos dos días presenciales y encuestas trimestrales.", ["en definitiva combinamos dos dias presenciales y encuestas trimestrales", "perfecto modelo hibrido y medicion trimestral", "coincidimos en presentar ese equilibrio"], "«En definitiva, combinamos dos días presenciales y encuestas.»", "«En definitiva, combinamos dos días presenciales y encuestas.»"),
      tutor("¿Y qué argumento usarías si dirección pregunta por los costes de oficina?", "وما الحجة التي ستستخدمها لو سألت الإدارة عن تكاليف المكتب؟", "And what argument would you use if management asks about office costs?"),
      you("Say flexible spaces reduce fixed costs and improve retention.", "قل إن المساحات المرنة تقلل التكاليف الثابتة وتحسن الاحتفاظ بالموظفين.", "Los espacios flexibles reducen costes fijos y mejoran la retención.", ["los espacios flexibles reducen costes fijos y mejoran la retencion", "ahorramos en espacio y retenemos mejor el talento", "reduce gastos fijos y aumenta la retencion"], "«Los espacios flexibles reducen costes fijos y mejoran la retención.»", "«Los espacios flexibles reducen costes fijos y mejoran la retención.»"),
    ],
    keyPhrases: [
      { es: "Entiendo tu postura; no obstante…", ar: "أتفهم موقفك؛ ومع ذلك…", en: "I understand your stance; nevertheless…" },
      { es: "Se va transformando cada vez más.", ar: "يتحول تدريجياً أكثر فأكثر.", en: "It is gradually transforming more and more." },
      { es: "Debe de haber tenido un imprevisto.", ar: "لا بد أنه واجه طارئاً.", en: "He must have had an unforeseen issue." },
    ],
  },
  {
    id: "ave-b2-estilo-indirecto", level: "B2", icon: "💬", minutes: 10,
    situationEn: "AVE B2.3 T7–T9: Favours, reported speech & negotiation", situationAr: "AVE B2.3 م7–9: التوصيات والكلام المنقول والتفاوض",
    settingEn: "Relaying a director's message, negotiating supplier terms and asking a colleague for help.", settingAr: "نقل توجيهات المديرة، والتفاوض على السعر، وطلب المساعدة.",
    goalEn: "Use reported speech backshifts, «¿te importaría que…?» and «siempre y cuando».", goalAr: "طبّق الكلام المنقول وطلب الإذن والشرط.",
    turns: [
      tutor("¿Qué nos dijo exactamente la directora ayer antes de marcharse?", "ماذا قالت لنا المديرة بالضبط أمس قبل المغادرة؟", "What exactly did the director tell us yesterday before leaving?"),
      you("Report that she asked us to send the draft and assured us the budget was approved.", "انقل أنها طلبت إرسال المسودة وأكدت إقرار الميزانية.", "Nos pidió que enviáramos el borrador y aseguró que el presupuesto estaba aprobado.", ["nos pidio que enviaramos el borrador y aseguro que el presupuesto estaba aprobado", "dijo que el presupuesto estaba aprobado y pidio el borrador", "nos pidio que revisaramos el borrador"], "«Nos pidió que enviáramos el borrador y aseguró que estaba aprobado.»", "«Nos pidió que enviáramos el borrador y aseguró que estaba aprobado.»"),
      tutor("Perfecto. El proveedor ahora pide un diez por ciento más.", "ممتاز. المورد يطلب الآن زيادة عشرة بالمئة.", "Perfect. The supplier now asks for ten percent more."),
      you("Offer a two-year contract provided they keep shipping included.", "اعرض عقد سنتين شريطة شمول الشحن.", "Aceptamos el cinco por ciento siempre y cuando incluyan el envío.", ["aceptamos el cinco por ciento siempre y cuando incluyan el envio", "si firmamos dos anos siempre y cuando bajen la subida", "acordamos un seis por ciento a condicion de que incluyan el envio"], "«Aceptamos el 5% siempre y cuando incluyan el envío.»", "«Aceptamos el 5% siempre y cuando incluyan el envío.»"),
      tutor("Genial. ¿Me echas una mano revisando la traducción del catálogo artístico?", "رائع. هل تساعدني في مراجعة ترجمة كتالوج الفن؟", "Great. Will you give me a hand reviewing the art catalogue translation?"),
      you("Agree warmly and ask if they mind if you send comments tomorrow.", "وافق بحرارة واسأل هل يمانعون لو أرسلت الملاحظات غداً.", "Cuenta conmigo. ¿Te importaría que te enviara los comentarios mañana?", ["cuenta conmigo te importaria que te enviara los comentarios manana", "faltaria mas te importaria que lo revise manana", "claro te lo mando manana"], "«Cuenta conmigo. ¿Te importaría que te lo enviara mañana?»", "«Cuenta conmigo. ¿Te importaría que te lo enviara mañana?»"),
      tutor("Por mí, faltaría más. Por cierto, ¿qué novela hispana me recomiendas?", "من جهتي بكل سرور. بالمناسبة، أي رواية إسبانية ترشح لي؟", "No problem at all. By the way, which Hispanic novel do you recommend?"),
      you("Recommend one and say its prose captivates from the first page.", "رشح رواية وقل إن نثرها يأسر القارئ من الصفحة الأولى.", "Te recomiendo cuentos de Borges; su prosa cautiva desde la primera página.", ["te recomiendo cuentos de borges su prosa cautiva desde la primera pagina", "te recomiendo cien anos de soledad su prosa cautiva", "lee lorca o borges son imprescindibles"], "«Te recomiendo Borges; su prosa cautiva desde la primera página.»", "«Te recomiendo Borges; su prosa cautiva desde la primera página.»"),
    ],
    keyPhrases: [
      { es: "Nos pidió que enviáramos…", ar: "طلبت منّا أن نرسل…", en: "She asked us to send…" },
      { es: "Siempre y cuando incluyan…", ar: "شريطة أن يشملوا…", en: "Provided they include…" },
      { es: "¿Te importaría que lo enviara mañana?", ar: "هل تمانع لو أرسلته غداً؟", en: "Would you mind if I sent it tomorrow?" },
    ],
  },
  {
    id: "ave-b2-gastronomia-reclamacion", level: "B2", icon: "🍽️", minutes: 10,
    situationEn: "AVE B2.4 T10–T12: Counterfactuals, gastronomy & formal claims", situationAr: "AVE B2.4 م10–12: الشرط بالماضي والمطاعم والشكوى الرسمية",
    settingEn: "Handling a billing error after a business dinner and praising the cuisine.", settingAr: "معالجة خطأ في الفاتورة بعد عشاء عمل وتقييم الطعام.",
    goalEn: "Use 3rd conditional, culinary «estar/ser» nuances and formal claim register.", goalAr: "استخدم الشرط المستحيل بالماضي ولغة الشكوى الرسمية.",
    turns: [
      tutor("Buenas tardes, restaurante El Patio. ¿Cómo estuvo ayer la comida de negocios?", "مساء الخير، مطعم الباتيو. كيف كان عشاء العمل أمس؟", "Good afternoon, El Patio restaurant. How was yesterday's business meal?"),
      you("Praise the seasonal fish saying it was cooked to perfection.", "أثنِ على السمك الموسمي وقل إنه كان مضبوطاً تماماً.", "El pescado de temporada estaba jugoso y en su punto.", ["el pescado de temporada estaba jugoso y en su punto", "la comida estuvo deliciosa y en su punto", "el servicio fue atento y el plato estaba en su punto"], "«El pescado de temporada estaba jugoso y en su punto.»", "«El pescado de temporada estaba jugoso y en su punto.»"),
      tutor("Me alegra oírlo. ¿En qué podemos ayudarle hoy?", "يسعدني سماع ذلك. كيف نساعدك اليوم؟", "Glad to hear it. How can we help you today?"),
      you("Explain politely that there was a duplicate charge and request a refund.", "اشرح بأدب وجود خصم مكرر واطلب استرداد المبلغ.", "Constatamos un cobro duplicado; por consiguiente, solicito el reintegro del importe.", ["constatamos un cobro duplicado por consiguiente solicito el reintegro del importe", "nos cobraron dos veces solicito la devolucion del importe", "hay un cargo duplicado quiero el reembolso"], "«Constatamos un cobro duplicado; por consiguiente, solicito el reintegro.»", "«Constatamos un cobro duplicado; por consiguiente, solicito el reintegro.»"),
      tutor("Disculpe las molestias. ¿Por qué no nos llamó anoche al ver el tique?", "نعتذر عن الإزعاج. لمَ لم تتصل بنا الليلة الماضية عند رؤية الإيصال؟", "Sorry for the trouble. Why didn't you call us last night on seeing the receipt?"),
      you("Answer with a 3rd conditional: had you seen it earlier, you would have called.", "أجب بشرط ماضٍ: لو رأيته أبكر لكنت اتصلت.", "Si lo hubiera visto antes, habría llamado enseguida.", ["si lo hubiera visto antes habria llamado enseguida", "de haberlo visto antes habria avisado anoche", "si me hubiera dado cuenta habria llamado"], "«Si lo hubiera visto antes, habría llamado enseguida.»", "«Si lo hubiera visto antes, habría llamado enseguida.»"),
      tutor("Enviaremos la rectificación hoy mismo. ¿Necesita confirmación escrita?", "سنرسل التصحيح اليوم نفسه. هل تحتاج تأكيداً مكتوباً؟", "We will send the correction today. Do you need written confirmation?"),
      you("Ask them to attach the receipt by email per your company rules.", "اطلب إرفاق الإيصال بالبريد وفق لائحة الشركة.", "Sí, por favor, adjunten el justificante por correo según nuestro reglamento.", ["si por favor adjunten el justificante por correo segun nuestro reglamento", "si envienme el comprobante por escrito por favor", "si adjunten la factura rectificada"], "«Sí, adjunten el justificante por correo.»", "«Sí, adjunten el justificante por correo.»"),
    ],
    keyPhrases: [
      { es: "Estaba jugoso y en su punto.", ar: "كان طرياً ومضبوطاً تماماً.", en: "It was juicy and cooked to perfection." },
      { es: "Por consiguiente, solicito el reintegro.", ar: "وبناءً عليه، أطلب استرداد المبلغ.", en: "Consequently, I request reimbursement." },
      { es: "Si lo hubiera visto antes, habría…", ar: "لو رأيته أبكر، لكنت…", en: "Had I seen it earlier, I would have…" },
    ],
  },

  // ===================== C1 (AVE C1.1 – C1.4) =====================
  {
    id: "ave-c1-protagonistas", level: "C1", icon: "🎙️", minutes: 11,
    situationEn: "AVE C1.1 T1–T3: Radio interview & unexpected mishaps", situationAr: "AVE C1.1 م1–3: مقابلة إذاعية وحوادث طارئة",
    settingEn: "Being interviewed on Spanish radio about your career and a recent mishap.", settingAr: "مقابلة إذاعية عن مسيرتك المهنية وموقف طارئ.",
    goalEn: "Use stylistic adjectives, «antes de que + subj.» and past conjecture.", goalAr: "وظّف الصفات التقييمية و«antes de que» والتخمين في الماضي.",
    turns: [
      tutor("Bienvenida al programa. ¿Qué papel desempeñó su antiguo mentor en su carrera?", "مرحباً بك في البرنامج. ما الدور الذي أدّاه مرشدك السابق في مسيرتك؟", "Welcome to the show. What role did your former mentor play in your career?"),
      you("Say he was a great support before you launched your own project.", "قل إنه كان دعماً عظيماً قبل أن تطلق مشروعك.", "Fue un gran apoyo antes de que lanzara mi propio proyecto.", ["fue un gran apoyo antes de que lanzara mi propio proyecto", "mi antiguo mentor desempeno un papel decisivo", "antes de que empezara me ayudo mucho"], "«Fue un gran apoyo antes de que lanzara mi propio proyecto.»", "«Fue un gran apoyo antes de que lanzara mi propio proyecto.»"),
      tutor("Tras tantos años, ¿qué es lo que más valora de aquella etapa?", "بعد كل هذه السنوات، ما أكثر ما تقدّره في تلك المرحلة؟", "After so many years, what do you value most from that stage?"),
      you("Say following difficult beginnings, you learned to remain calm under pressure.", "قل إنه بعد البدايات الصعبة تعلّمت الحفاظ على الهدوء تحت الضغط.", "Tras unos inicios exigentes, aprendí a mantener la calma.", ["tras unos inicios exigentes aprendi a mantener la calma", "al cabo de los anos aprendi a trabajar con serenidad", "despues de aquella etapa valore la constancia"], "«Tras unos inicios exigentes, aprendí a mantener la calma.»", "«Tras unos inicios exigentes, aprendí a mantener la calma.»"),
      tutor("Nos contaron que ayer hubo una fuga de agua en su estudio justo antes del directo.", "أخبرونا بحدوث تسرب مياه في الاستوديو أمس قبل البث المباشر بقليل.", "We heard there was a water leak in your studio yesterday right before going live."),
      you("Speculate in conditional about who could have left the valve open.", "خمّن بصيغة الشرطي عمّن قد يكون ترك الصنبور مفتوحاً.", "¿Quién se habría dejado abierta la llave? Seguramente sería un despiste.", ["quien se habria dejado abierta la llave seguramente seria un despiste", "alguien se habria despistado con el grifo", "habria sido un fallo de la tuberia"], "«¿Quién se habría dejado abierta la llave?»", "«¿Quién se habría dejado abierta la llave?»"),
      tutor("Por suerte el seguro lo cubrió sin pegas. ¿Qué consejo daría a jóvenes periodistas?", "لحسن الحظ غطاه التأمين دون عقبات. ما نصيحتك للصحفيين الشباب؟", "Luckily insurance covered it without a hitch. What advice would you give young journalists?"),
      you("Say it is essential to verify sources and write with clarity.", "قل إنه من الضروري التحقق من المصادر والكتابة بوضوح.", "Es imprescindible contrastar las fuentes y escribir con claridad.", ["es imprescindible contrastar las fuentes y escribir con claridad", "conviene verificar datos y mantener el rigor", "hay que contrastar fuentes siempre"], "«Es imprescindible contrastar las fuentes y escribir con claridad.»", "«Es imprescindible contrastar las fuentes y escribir con claridad.»"),
    ],
    keyPhrases: [
      { es: "Antes de que lanzara el proyecto…", ar: "قبل أن يطلق المشروع…", en: "Before she launched the project…" },
      { es: "Tras unos inicios exigentes…", ar: "عقب بدايات شاقة…", en: "Following demanding beginnings…" },
      { es: "¿Quién habría dejado…?", ar: "من تُرى ترك…؟", en: "Who could have left…?" },
    ],
  },
  {
    id: "ave-c1-mundo-laboral", level: "C1", icon: "🕊️", minutes: 12,
    situationEn: "AVE C1.2 T4–T6: Executive diplomacy & conflict resolution", situationAr: "AVE C1.2 م4–6: الدبلوماسية المؤسسية وحل نزاعات العمل",
    settingEn: "Pushing back on an unrealistic product launch timeline in a leadership meeting.", settingAr: "الاعتراض الدبلوماسي على جدول إطلاق غير واقعي في اجتماع قيادي.",
    goalEn: "Separate the problem from people, record agreements in minutes and offer trade-offs.", goalAr: "افصل المشكلة عن الأشخاص، وثّق الاتفاق في المحضر، واعرض البدائل.",
    turns: [
      tutor("Proponemos lanzar en cuatro semanas; el mercado no espera.", "نقترح الإطلاق في أربعة أسابيع؛ السوق لا ينتظر.", "We propose launching in four weeks; the market doesn't wait."),
      you("Acknowledge market pressure, then raise concern over quality with «aun así».", "اعترف بضغط السوق ثم أبدِ قلقك على الجودة بـ «aun así».", "Entiendo la presión del mercado; aun así, me preocupa mermar la calidad.", ["entiendo la presion del mercado aun asi me preocupa mermar la calidad", "comprendo la urgencia aun asi temo por la calidad", "entiendo la presion pero cuestiono la calidad"], "«Entiendo la presión del mercado; aun así, me preocupa mermar la calidad.»", "«Entiendo la presión del mercado; aun así, me preocupa mermar la calidad.»"),
      tutor("¿Acaso dudas del compromiso del equipo?", "هل تشك في التزام الفريق؟", "Are you doubting the team's commitment?"),
      you("Say you don't doubt the team; you question the scope within four weeks.", "قل إنك لا تشك في الفريق؛ بل تناقش اتساع النطاق خلال أربعة أسابيع.", "No dudo del equipo; cuestiono que el alcance quepa en cuatro semanas.", ["no dudo del equipo cuestiono que el alcance quepa en cuatro semanas", "confio en el equipo pero cuestiono los plazos", "no cuestiono a las personas sino el alcance"], "«No dudo del equipo; cuestiono que el alcance quepa en cuatro semanas.»", "«No dudo del equipo; cuestiono que el alcance quepa en cuatro semanas.»"),
      tutor("¿Qué alternativas planteas para subsanar este bloqueo?", "ما البدائل التي تطرحها لتجاوز هذا التعثر؟", "What alternatives do you propose to remedy this deadlock?"),
      you("Offer two structured options using «o bien… o bien…».", "قدّم خيارين محددين بـ «o bien… o bien…».", "O bien acotamos el alcance, o bien ampliamos la entrega a ocho semanas.", ["o bien acotamos el alcance o bien ampliamos la entrega a ocho semanas", "o bien reducimos funciones o bien ampliamos el plazo", "dos opciones menos alcance o ocho semanas"], "«O bien acotamos el alcance, o bien ampliamos a ocho semanas.»", "«O bien acotamos el alcance, o bien ampliamos a ocho semanas.»"),
      tutor("De acuerdo, ocho semanas con alcance completo. ¿Cómo lo documentamos?", "حسناً، ثمانية أسابيع بالنطاق الكامل. كيف نوثّق ذلك؟", "Agreed, eight weeks with full scope. How do we document it?"),
      you("Suggest recording the consensus and owners in the meeting minutes.", "اقترح إثبات الإجماع والمسؤولين في محضر الاجتماع.", "Conviene dejar constancia del consenso y los responsables en el acta.", ["conviene dejar constancia del consenso y los responsables en el acta", "lo recogemos en el acta con fechas y responsables", "deberiamos anotarlo en el acta definitiva"], "«Conviene dejar constancia del consenso en el acta.»", "«Conviene dejar constancia del consenso en el acta.»"),
    ],
    keyPhrases: [
      { es: "Aun así, me preocupa mermar la calidad.", ar: "ومع ذلك، يقلقني الإضرار بالجودة.", en: "Even so, I'm worried about impairing quality." },
      { es: "No dudo del equipo; cuestiono el alcance.", ar: "لا أشك في الفريق؛ أناقش النطاق.", en: "I don't doubt the team; I question the scope." },
      { es: "Dejar constancia en el acta", ar: "توثيق الأمر في محضر الاجتماع", en: "To record in the minutes" },
    ],
  },
  {
    id: "ave-c1-consumo-medios", level: "C1", icon: "📰", minutes: 11,
    situationEn: "AVE C1.3 T7–T9: Advertising, press & Latin American varieties", situationAr: "AVE C1.3 م7–9: النقد الإعلامي والإعلانات وتنوع الإسبانية",
    settingEn: "Analyzing a viral marketing campaign and regional reporting with a colleague.", settingAr: "تحليل حملة إعلانية وخبر صحفي مع زميل من أمريكا اللاتينية.",
    goalEn: "Deconstruct bias, use nominalization and recognize regional varieties.", goalAr: "فكّك الانحياز الإعلامي واستخدم الاسمية وتعرّف على التنوع الإقليمي.",
    turns: [
      tutor("¿Viste ese anuncio que promete «cero impacto ambiental» sin mostrar cifras?", "هل رأيت ذلك الإعلان الذي يعد بـ «صفر أثر بيئي» دون عرض أرقام؟", "Did you see that ad promising 'zero environmental impact' without showing figures?"),
      you("Point out it's greenwashing that appeals to emotion while lacking transparency.", "أشر إلى أنه غسيل أخضر يخاطب العاطفة ويفتقر للشفافية.", "Es un lavado verde que apela a la emoción pero carece de transparencia.", ["es un lavado verde que apela a la emocion pero carece de transparencia", "es lavado verde busca persuadir sin datos", "la falta de transparencia genera desconfianza"], "«Es un lavado verde que apela a la emoción pero carece de transparencia.»", "«Es un lavado verde que apela a la emoción pero carece de transparencia.»"),
      tutor("Además, varios titulares sensacionalistas lo repitieron sin contrastar.", "علاوة على ذلك، كررته عدة عناوين مثيرة دون تدقيق.", "Besides, several sensational headlines repeated it without fact-checking."),
      you("Say given that sources vary, you always cross-check independent outlets.", "قل إنه نظراً لتفاوت المصادر، تتحقق دائماً من مصادر مستقلة.", "Dado que los enfoques están sesgados, contrasto fuentes independientes.", ["dado que los enfoques estan sesgados contrasto fuentes independientes", "contrasto al menos dos fuentes independientes antes de creerlo", "por ende conviene verificar fuentes primarias"], "«Dado que los enfoques están sesgados, contrasto fuentes independientes.»", "«Dado que los enfoques están sesgados, contrasto fuentes independientes.»"),
      tutor("Por cierto, en la crónica argentina leí «decime qué opinás del celular nuevo».", "بالمناسبة، في المقال الأرجنتيني قرأتُ صيغة «decime / opinás».", "By the way, in the Argentine chronicle I read 'decime qué opinás del celular nuevo'."),
      you("Explain that voseo is standard in Argentina and «celular» means mobile.", "اشرح أن «voseo» معياري في الأرجنتين وأن «celular» تعني الجوال.", "El voseo es culto en Argentina, y celular equivale a móvil en España.", ["el voseo es culto en argentina y celular equivale a movil en espana", "es voseo rioplatense perfectamente valido y celular es movil", "en america usan celular y en argentina voseo"], "«El voseo es culto en Argentina, y celular equivale a móvil.»", "«El voseo es culto en Argentina, y celular equivale a móvil.»"),
      tutor("¿Qué recomendarías para resumir este informe a un lector internacional?", "بمَ تنصح لتلخيص هذا التقرير لقارئ دولي؟", "What would you recommend to summarize this report for an international reader?"),
      you("Recommend nominalizing key findings and keeping concise mediation.", "أوصِ باستخدام الاسمية للنتائج الرئيسية والوساطة الموجزة.", "Conviene sintetizar los hallazgos clave mediante una mediación concisa.", ["conviene sintetizar los hallazgos clave mediante una mediacion concisa", "resumir las tesis centrales evitando digresiones", "en resumidas cuentas exponer los hechos sin sesgo"], "«Conviene sintetizar los hallazgos mediante una mediación concisa.»", "«Conviene sintetizar los hallazgos mediante una mediación concisa.»"),
    ],
    keyPhrases: [
      { es: "Carece de transparencia.", ar: "يفتقر إلى الشفافية.", en: "It lacks transparency." },
      { es: "Contrastar fuentes independientes", ar: "التحقق من مصادر مستقلة", en: "To cross-check independent sources" },
      { es: "Sintetizar los hallazgos clave", ar: "تلخيص النتائج الرئيسية", en: "To synthesize key findings" },
    ],
  },
  {
    id: "ave-c1-futuro-verde", level: "C1", icon: "🌍", minutes: 12,
    situationEn: "AVE C1.4 T10–T12: Ecology, literature & DELE C1 precision", situationAr: "AVE C1.4 م10–12: مستقبل أخضر والأدب وإتقان DELE C1",
    settingEn: "Debating climate policy and cultural humour ahead of a DELE C1 oral exam.", settingAr: "نقاش حول السياسة المناخية والأدب والفكاهة استعداداً لـ DELE C1.",
    goalEn: "Use impersonal scientific prose, idioms and subjunctive tense agreement.", goalAr: "استخدم الأسلوب العلمي الموضوعي والتعابير الاصطلاحية وتوافق الأزمنة.",
    turns: [
      tutor("Según el informe hídrico, los acuíferos han disminuido un quince por ciento.", "بحسب التقرير المائي، انخفضت طبقات المياه الجوفية بنسبة 15%.", "According to the water report, aquifers have declined by fifteen percent."),
      you("Respond impersonally that energy transition and water savings are urgent.", "أجب بأسلوب موضوعي غير شخصي أن التحول الطاقي وتوفير المياه أمران عاجلان.", "Se desprende que urgen el ahorro hídrico y la transición energética.", ["se desprende que urgen el ahorro hidrico y la transicion energetica", "se observa que hace falta una transicion energetica firme", "cabe senalar que urge proteger los recursos naturales"], "«Se desprende que urgen el ahorro hídrico y la transición energética.»", "«Se desprende que urgen el ahorro hídrico y la transición energética.»"),
      tutor("En la parte literaria, ¿qué aporta el Instituto Cervantes al mundo hispano?", "في الشق الأدبي، ماذا يقدّم معهد سرفانتس للعالم الناطق بالإسبانية؟", "On the literary side, what does Instituto Cervantes contribute to the Hispanic world?"),
      you("Say it promotes reading and safeguards pan-Hispanic linguistic unity.", "قل إنه يعزّز القراءة ويحافظ على وحدة الإسبانية عبر القارات.", "Fomenta la lectura y vela por la unidad panhispánica del idioma.", ["fomenta la lectura y vela por la unidad panhispanica del idioma", "promueve la cultura y el fomento de la lectura", "cuida el espanol en todas sus variantes"], "«Fomenta la lectura y vela por la unidad panhispánica.»", "«Fomenta la lectura y vela por la unidad panhispánica.»"),
      tutor("En «Dele que DELE» vimos humor gráfico. ¿Por qué cuesta tanto entender la ironía?", "في محور «Dele que DELE» رأينا الكاريكاتير. لماذا يصعب فهم السخرية؟", "In 'Dele que DELE' we saw cartoons. Why is irony so hard to catch?"),
      you("Explain that grasping double meanings requires knowing the cultural context.", "اشرح أن التقاط المعاني المزدوجة يتطلب معرفة السياق الثقافي.", "Pillar un doble sentido exige conocer el trasfondo cultural.", ["pillar un doble sentido exige conocer el trasfondo cultural", "la ironia depende de referencias compartidas", "sin contexto cultural no se capta el chiste"], "«Pillar un doble sentido exige conocer el trasfondo cultural.»", "«Pillar un doble sentido exige conocer el trasfondo cultural.»"),
      tutor("¡Excelente análisis! ¿Crees que hace cinco años habrías explicado esto igual?", "تحليل ممتاز! هل تعتقد أنك قبل خمس سنوات كنت ستشرح هذا بنفس المستوى؟", "Excellent analysis! Do you think five years ago you would have explained this the same way?"),
      you("Reply using subjunctive tense sequence: you doubt you had the nuance back then.", "أجب بتوافق الأزمنة الالتزامي: تشك أنك امتلكت تلك الدقة آنذاك.", "Dudo que entonces dominara tantos matices como ahora.", ["dudo que entonces dominara tantos matices como ahora", "no creo que hace cinco anos tuviera esta fluidez", "ojala hubiera empezado antes pero estoy muy satisfecho"], "«Dudo que entonces dominara tantos matices como ahora.»", "«Dudo que entonces dominara tantos matices como ahora.»"),
    ],
    keyPhrases: [
      { es: "Se desprende que urgen medidas.", ar: "يُستنتج أن الإجراءات عاجلة.", en: "It follows that measures are urgent." },
      { es: "Velar por la unidad panhispánica", ar: "الحفاظ على الوحدة اللغوية الشاملة", en: "To safeguard pan-Hispanic unity" },
      { es: "Dudo que entonces dominara…", ar: "أشك أنني أتقنت آنذاك…", en: "I doubt back then I mastered…" },
    ],
  },

  // ===================== C2 (PCIC C2 · Maestría) =====================
  {
    id: "pcic-c2-defensa-academica", level: "C2", icon: "🎓", minutes: 13,
    situationEn: "PCIC C2: Defending a scholarly thesis", situationAr: "PCIC C2: الدفاع عن أطروحة بحثية",
    settingEn: "An examiner challenges your methodology in an academic viva.", settingAr: "مُمتحِن يناقش منهجيتك في مناقشة علمية.",
    goalEn: "Concede wording limits, defend evidence and propose replication.", goalAr: "استدرك على الصياغة، ودافع عن الأدلة، واقترح إعادة التجربة.",
    turns: [
      tutor("Su premisa central adolece de cierta circularidad, ¿no cree?", "فرضيتكم الأساسية تعاني من قدر من الدائرية، ألا ترون ذلك؟", "Your central premise suffers from some circularity, don't you think?"),
      you("Concede partially while protecting the data.", "استدرك جزئياً مع حماية الأدلة.", "Reconozco ese riesgo en la formulación, no en los datos.", ["reconozco ese riesgo en la formulacion no en los datos", "es posible en el planteamiento pero no en la evidencia", "acepto la critica parcial sobre la formulacion"], "«Reconozco ese riesgo en la formulación, no en los datos.»", "«Reconozco ese riesgo en la formulación, no en los datos.»", { en: "Concede wording, defend evidence.", ar: "استدرك على الصياغة، ودافع عن الأدلة." }),
      tutor("¿Cómo demostraría que no es un artefacto de la muestra?", "كيف تُثبت أنها ليست نتاجاً للعينة؟", "How would you show it isn't a sample artefact?"),
      you("Propose a replication with stricter exclusion criteria.", "اقترح إعادة التجربة بمعايير استبعاد أدق.", "Propongo una réplica con criterios de exclusión distintos.", ["propongo una replica con criterios de exclusion distintos", "replicaria el estudio con otros criterios", "sugiero repetir con una muestra diferente"], "«Propongo una réplica con criterios de exclusión distintos.»", "«Propongo una réplica con criterios de exclusión distintos.»"),
      tutor("De haber detectado antes esa anomalía, ¿habría cambiado el diseño?", "لو اكتشفت هذا الشذوذ مبكراً، هل كنت ستغيّر التصميم؟", "Had you detected that anomaly earlier, would you have changed the design?"),
      you("Answer with «De haber + participio» counterfactual.", "أجب بصيغة «De haber + participio» الافتراضية.", "De haberla detectado, habría ampliado la muestra inicial.", ["de haberla detectado habria ampliado la muestra inicial", "si la hubiera detectado antes habria ampliado la muestra", "sin duda habria aumentado el tamano muestral"], "«De haberla detectado, habría ampliado la muestra inicial.»", "«De haberla detectado, habría ampliado la muestra inicial.»"),
      tutor("¿Diría que su conclusión es generalizable?", "هل تقول إن استنتاجك قابل للتعميم؟", "Would you say your conclusion is generalizable?"),
      you("Qualify the scope using «distar mucho de».", "حدّد النطاق بدقة مستخدماً «distar mucho de».", "Es generalizable al ámbito estudiado; dista mucho de ser universal.", ["es generalizable al ambito estudiado dista mucho de ser universal", "sirve para este contexto pero dista de ser universal", "aplica al contexto estudiado y no es universal"], "«Es generalizable al ámbito estudiado; dista mucho de ser universal.»", "«Es generalizable al ámbito estudiado; dista mucho de ser universal.»"),
    ],
    keyPhrases: [
      { es: "Reconozco ese riesgo en X, no en Y.", ar: "أقرّ بهذا الخطر في X، لا في Y.", en: "I acknowledge that risk in X, not in Y." },
      { es: "De haber + participio, habría…", ar: "لو حدث كذا، لكان…", en: "Had … happened, I would have…" },
      { es: "Dista mucho de ser universal.", ar: "بعيد كل البعد عن أن يكون شاملاً.", en: "It is far from universal." },
    ],
  },
  {
    id: "pcic-c2-puente-cultural", level: "C2", icon: "🌐", minutes: 12,
    situationEn: "PCIC C2: Intercultural mediation across languages", situationAr: "PCIC C2: الوساطة الثقافية واللغوية المتقنة",
    settingEn: "Explaining Hispanic customs to an Arabic-speaking colleague without clichés.", settingAr: "شرح العادات الإسبانية لزميل يتحدث العربية دون صور نمطية.",
    goalEn: "Compare cultural rituals thoughtfully and normalize mistakes idiomatically.", goalAr: "قارن بين الطقوس الثقافية بعمق وطبّع الأخطاء بتعابير أصيلة.",
    turns: [
      tutor("No entiendo la sobremesa. ¿Por qué quedarse tanto tiempo en la mesa?", "لا أفهم «la sobremesa». لماذا البقاء طويلاً على المائدة؟", "I don't get sobremesa. Why stay so long at the table?"),
      you("Define it clearly without romanticizing.", "عرّفها بوضوح دون مبالغة.", "Es la conversación que sigue a la comida, sin prisa y sin agenda.", ["es la conversacion que sigue a la comida sin prisa y sin agenda", "es quedarse charlando tras la comida sin prisa", "es el tiempo de conversacion despues de comer"], "«Es la conversación que sigue a la comida, sin prisa.»", "«Es la conversación que sigue a la comida, sin prisa.»"),
      tutor("En mi cultura también charlamos horas tomando té.", "في ثقافتنا نتحدث أيضاً لساعات مع الشاي.", "In my culture we also chat for hours over tea."),
      you("Draw the parallel and note the difference in pace or beverage.", "ارسم التشابه وأشر للاختلاف في الإيقاع أو المشروب.", "El fondo es el mismo; cambia el ritmo y el ritual.", ["el fondo es el mismo cambia el ritmo y el ritual", "el fondo es el mismo cambia el ritmo y la bebida", "compartimos la hospitalidad aunque difiere el ritual"], "«El fondo es el mismo; cambia el ritmo y el ritual.»", "«El fondo es el mismo; cambia el ritmo y el ritual.»"),
      tutor("¿Cómo evitar malentendidos pragmáticos cuando viajo por trabajo?", "كيف أتجنب سوء الفهم التداولي عند السفر للعمل؟", "How do I avoid pragmatic misunderstandings when travelling for work?"),
      you("Recommend observing first and asking without taking things for granted.", "أوصِ بالملاحظة والسؤال دون افتراضات مسبقة.", "Observar primero y preguntar con naturalidad, sin dar nada por hecho.", ["observar primero y preguntar con naturalidad sin dar nada por hecho", "mirar y preguntar sin dar nada por hecho", "observar primero y no suponer"], "«Observar primero y preguntar, sin dar nada por hecho.»", "«Observar primero y preguntar, sin dar nada por hecho.»"),
      tutor("¿Y si aun así meto la pata con un registro equivocado?", "وماذا لو أخطأتُ في الأسلوب رغم ذلك؟", "And what if I still slip up with the wrong register?"),
      you("Normalize the error with an idiomatic Spanish phrase.", "طبّع الخطأ بعبارة اصطلاحية إسبانية.", "No pasa nada: al fin y al cabo, todos aprendemos así.", ["no pasa nada al fin y al cabo todos aprendemos asi", "tranquilo al fin y al cabo todos nos equivocamos", "no pasa nada errando se aprende"], "«No pasa nada: al fin y al cabo, todos aprendemos así.»", "«No pasa nada: al fin y al cabo, todos aprendemos así.»"),
    ],
    keyPhrases: [
      { es: "El fondo es el mismo; cambia el ritmo.", ar: "الجوهر واحد؛ الإيقاع يختلف.", en: "The core is the same; the pace differs." },
      { es: "Sin dar nada por hecho", ar: "دون افتراض أي شيء مسبقاً", en: "Taking nothing for granted" },
      { es: "Al fin y al cabo…", ar: "في نهاية المطاف…", en: "After all…" },
    ],
  },
  {
    id: "pcic-c2-debate-juridico", level: "C2", icon: "⚖️", minutes: 12,
    situationEn: "PCIC C2: Legal clauses & institutional precision", situationAr: "PCIC C2: النصوص القانونية والتعاقدية الدقيقة",
    settingEn: "Reviewing an ambiguous intellectual-property clause with legal counsel.", settingAr: "مراجعة بند تعاقدي غامض للملكية الفكرية مع مستشار قانوني.",
    goalEn: "Spot legal ambiguity, propose exact wording and invoke statutory terms.", goalAr: "اكشف الغموض التعاقدي، واقترح صياغة دقيقة، واستخدم التعابير القانونية.",
    turns: [
      tutor("La cláusula séptima cede los derechos «en cualquier formato futuro». ¿La firmamos tal cual?", "البند السابع يتنازل عن الحقوق «بأي صيغة مستقبلية». هل نوقّعه كما هو؟", "Clause seven assigns rights 'in any future format'. Do we sign as is?"),
      you("Say the phrasing is overly broad and lacks temporal limits.", "قل إن الصياغة فضفاضة وتفتقر إلى حدود زمنية.", "Esa redacción resulta excesivamente laxa y adolece de límites temporales.", ["esa redacción resulta excesivamente laxa y adolece de limites temporales", "esa redaccion resulta excesivamente laxa y adolece de limites temporales", "la clausula es ambigua y carece de limite temporal"], "«Esa redacción resulta laxa y adolece de límites temporales.»", "«Esa redacción resulta laxa y adolece de límites temporales.»"),
      tutor("¿Qué modificación propondría para salvaguardar nuestros intereses?", "ما التعديل الذي تقترحه لصون مصالحنا؟", "What amendment would you propose to safeguard our interests?"),
      you("Propose restricting the licence to five years without prejudice to renewals.", "اقترح قصر الترخيص على خمس سنوات دون الإخلال بالتجديد.", "Propongo acotar la licencia a cinco años, sin menoscabo de eventuales prórrogas.", ["propongo acotar la licencia a cinco anos sin menoscabo de eventuales prorrogas", "limitarla a cinco anos sin perjuicio de renovaciones", "restringir el alcance temporal a cinco anos"], "«Propongo acotar la licencia a cinco años, sin menoscabo de prórrogas.»", "«Propongo acotar la licencia a cinco años, sin menoscabo de prórrogas.»"),
      tutor("¿Y si la contraparte alega que esa práctica es habitual en el sector?", "وماذا لو تذرّع الطرف الآخر بأن هذه الممارسة معتادة في القطاع؟", "And what if the other party claims that practice is customary in the sector?"),
      you("Answer that custom does not override explicit contractual clarity.", "أجب بأن العرف التجاري لا يغني عن الوضوح التعاقدي الصريح.", "La costumbre sectorial no suple la seguridad jurídica del texto explícito.", ["la costumbre sectorial no suple la seguridad juridica del texto explicito", "el uso habitual no sustituye la claridad del contrato", "conviene explicitarlo por seguridad juridica"], "«La costumbre sectorial no suple la seguridad jurídica.»", "«La costumbre sectorial no suple la seguridad jurídica.»"),
      tutor("Bien argumentado. ¿Elevamos la contrapropuesta hoy?", "حجة متينة. هل نرفع المقترح المقابل اليوم؟", "Well argued. Shall we submit the counterproposal today?"),
      you("Agree and ask to record the amendment before signing.", "وافق واطلب إثبات التعديل قبل التوقيع.", "Procedamos, siempre que quede subsanada la ambigüedad previa a la firma.", ["procedamos siempre que quede subsanada la ambiguedad previa a la firma", "de acuerdo una vez subsanada la clausula firmamos", "si enviemosla hoy tras revisar el borrador"], "«Procedamos, siempre que quede subsanada la ambigüedad.»", "«Procedamos, siempre que quede subsanada la ambigüedad.»"),
    ],
    keyPhrases: [
      { es: "Adolece de límites temporales.", ar: "يعاني من غياب الحدود الزمنية.", en: "It lacks temporal limits." },
      { es: "Sin menoscabo de…", ar: "دون الإخلال بـ…", en: "Without prejudice to…" },
      { es: "Subsanar la ambigüedad", ar: "معالجة الغموض", en: "To remedy the ambiguity" },
    ],
  },
  {
    id: "pcic-c2-literatura-retorica", level: "C2", icon: "📜", minutes: 12,
    situationEn: "PCIC C2: Literary critique & public rhetoric", situationAr: "PCIC C2: النقد الأدبي وفن الخطابة العامة",
    settingEn: "Discussing a contemporary essay's style and delivering a closing keynote remark.", settingAr: "مناقشة أسلوب مقال معاصر وإلقاء كلمة ختامية بليغة.",
    goalEn: "Evaluate prose with C2 precision and use balanced rhetorical parallelisms.", goalAr: "قيّم الأسلوب النثري بدقة ووظّف التوازي البلاغي في الختام.",
    turns: [
      tutor("¿Qué le pareció la estructura retórica del ensayo inaugural?", "ما رأيك في البنية البلاغية للمقال الافتتاحي؟", "What did you think of the rhetorical structure of the opening essay?"),
      you("Praise its conciseness while noting an abrupt transition in the middle.", "أثنِ على إيجازه مع الإشارة إلى انتقال مفاجئ في المنتصف.", "Brilla por su economía verbal, aunque acusa una transición brusca en el tramo central.", ["brilla por su economia verbal aunque acusa una transicion brusca en el tramo central", "es muy conciso pero la transicion central resulta brusca", "destaca su brevedad aunque falla el enlace central"], "«Brilla por su economía verbal, aunque acusa una transición brusca.»", "«Brilla por su economía verbal, aunque acusa una transición brusca.»"),
      tutor("¿Y qué opina del uso de la paradoja en la conclusión?", "وما رأيك في توظيف المفارقة في الخاتمة؟", "And what do you think of the use of paradox in the conclusion?"),
      you("Say the paradox catches the listener off guard and invites reflection.", "قل إن المفارقة تشد السامع وتدعو للتأمل.", "La paradoja descoloca al lector y lo invita a replantearse lo evidente.", ["la paradoja descoloca al lector y lo invita a replantearse lo evidente", "obliga a reflexionar mas alla del lugar comun", "evita los topicos y suscita reflexion"], "«La paradoja descoloca al lector e invita a reflexionar.»", "«La paradoja descoloca al lector e invita a reflexionar.»"),
      tutor("Le toca cerrar el simposio en dos frases. ¿Qué mensaje elegiría?", "حان دورك لاختتام الندوة في جملتين. أي رسالة تختار؟", "It's your turn to close the symposium in two sentences. What message would you choose?"),
      you("Deliver a balanced rhetorical line about language as a bridge.", "ألقِ عبارة بلاغية متوازنة عن اللغة كجسر للتفاهم.", "No basta con traducir palabras; urge traducir miradas para tender puentes duraderos.", ["no basta con traducir palabras urge traducir miradas para tender puentes duraderos", "mas alla de las palabras la lengua tiende puentes entre culturas", "aprender una lengua es abrir otro horizonte"], "«No basta con traducir palabras; urge traducir miradas.»", "«No basta con traducir palabras; urge traducir miradas.»"),
      tutor("Una clausura memorable. Gracias por su lucidez.", "خاتمة لا تُنسى. شكراً لعمق رؤيتك.", "A memorable closing. Thank you for your lucidity."),
      you("Thank the audience warmly for their dialogue and listening.", "اشكر الحضور بحرارة على حوارهم وإصغائهم.", "El agradecimiento es mío por un diálogo tan fecundo como respetuoso.", ["el agradecimiento es mio por un dialogo tan fecundo como respetuoso", "muchas gracias a todos por su atencion y dialogo", "gracias por el enriquecedor intercambio"], "«El agradecimiento es mío por un diálogo tan fecundo.»", "«El agradecimiento es mío por un diálogo tan fecundo.»"),
    ],
    keyPhrases: [
      { es: "Brilla por su economía verbal.", ar: "يتألق بإيجازه البليغ.", en: "It shines for its verbal economy." },
      { es: "No basta con X; urge Y.", ar: "لا يكفي X؛ بل تشتد الحاجة إلى Y.", en: "X is not enough; Y is urgent." },
      { es: "Un diálogo tan fecundo como respetuoso.", ar: "حوار مثمر بقدر ما هو محترم.", en: "A dialogue as fruitful as it is respectful." },
    ],
  },
];

export const conversationById = new Map(conversations.map((c) => [c.id, c]));

/** Deterministic daily rotation so every learner gets a fresh scenario each day. */
export function conversationForDay(dayKey: string, levelFilter?: Cefr[]): Conversation[] {
  const pool = levelFilter?.length ? conversations.filter((c) => levelFilter.includes(c.level)) : conversations;
  const list = pool.length ? pool : conversations;
  const seed = [...dayKey].reduce((n, ch, i) => n + ch.charCodeAt(0) * (i + 3), 0);
  return [...list].sort((a, b) => {
    const ida = [...a.id].reduce((n, c, i) => n + c.charCodeAt(0) * (i + 1), 0);
    const idb = [...b.id].reduce((n, c, i) => n + c.charCodeAt(0) * (i + 1), 0);
    const ha = (seed * 37 + ida * ((seed % 11) + 1)) % 997;
    const hb = (seed * 37 + idb * ((seed % 11) + 1)) % 997;
    return ha - hb;
  });
}

export type ConversationGrade = "correct" | "close" | "incorrect";

/**
 * Grades a learner reply against accepted answers.
 * Full match → correct; ≥60% content-word overlap → close (partial credit); else incorrect.
 */
export function gradeConversationTurn(turn: LearnerTurn, reply: string): { grade: ConversationGrade; score: number } {
  const value = normalizeAnswer(reply);
  if (!value) return { grade: "incorrect", score: 0 };
  const accepted = [turn.model, ...turn.accept].map(normalizeAnswer);
  if (accepted.some((a) => a === value)) return { grade: "correct", score: 1 };
  const stop = new Set(["de", "la", "el", "los", "las", "un", "una", "que", "y", "a", "en", "por", "para", "con", "me", "te", "se", "lo", "mi", "tu", "su", "si", "no", "es", "son", "esta", "muy", "mas", "yo", "tu"]);
  const tokens = (s: string) => s.split(" ").filter((t) => t && !stop.has(t));
  const replyTokens = new Set(tokens(value));
  if (!replyTokens.size) return { grade: "incorrect", score: 0 };
  let best = 0;
  for (const candidate of accepted) {
    const candidateTokens = new Set(tokens(candidate));
    if (!candidateTokens.size) continue;
    let overlap = 0;
    for (const t of replyTokens) if (candidateTokens.has(t)) overlap++;
    best = Math.max(best, overlap / Math.max(replyTokens.size, candidateTokens.size));
  }
  if (best >= 0.6) return { grade: "close", score: 0.6 };
  if (best >= 0.3) return { grade: "close", score: 0.35 };
  return { grade: "incorrect", score: 0 };
}

export const levelsWithConversations: Cefr[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export function conversationCount(level?: Cefr) {
  return level ? conversations.filter((c) => c.level === level).length : conversations.length;
}
