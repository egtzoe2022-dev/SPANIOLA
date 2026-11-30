export type GrammarPoint = {
  es: string;
  ar: string;
};

export type GrammarDrill = {
  promptEn: string;
  promptAr: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  whyEn: string;
  whyAr: string;
};

export type ArabicGrammarGuide = {
  titleAr: string;
  explanationAr: string;
  points: GrammarPoint[];
  drills: GrammarDrill[];
};

const RAW_GRAMMAR_AR: Record<string, ArabicGrammarGuide> = {
  // ================= A0 (التمهيدي) =================
  "a0-vowels-sounds": {
    titleAr: "الحروف المتحركة الخمسة الثابتة (A, E, I, O, U)",
    explanationAr: "الإسبانية لغة صوتية بنسبة كبيرة: كل حرف متحرك له صوت واحد فقط لا يتغير أبداً! A = آ (مثل casa)، E = إيه (مثل mesa)، I = إي (مثل sí)، O = أوه (مثل sol)، U = أو (مثل luna). إذا أتقنت هذه الخمسة، ستقرأ أي كلمة إسبانية بسهولة.",
    points: [
      { es: "a → آ (casa)", ar: "صوت ألف مفتوحة واضحة" },
      { es: "e → إيه (mesa) / i → إي (sí)", ar: "فرّق بين الفتحة الممالة e والكسرة i" },
      { es: "o → أوه (sol) / u → أو (luna)", ar: "ضمة متوسطة o وضمة طويلة u" },
    ],
    drills: [
      { promptEn: "How many vowel sounds exist in Spanish?", promptAr: "كم عدد الحروف المتحركة الأساسية الثابتة في الإسبانية؟", options: ["5 (A, E, I, O, U)", "12", "3"], correctIndex: 0, whyEn: "Spanish has exactly 5 pure vowels.", whyAr: "الإسبانية تحتوي على 5 حروف متحركة فقط بصوت ثابت." },
      { promptEn: "Which word uses the 'o' sound?", promptAr: "أي كلمة تحتوي على صوت o (أوه)؟", options: ["sol", "casa", "mesa"], correctIndex: 0, whyEn: "sol has 'o', meaning sun.", whyAr: "كلمة sol (شمس) تحتوي على حرف o." },
    ],
  },
  "a0-special-letters": {
    titleAr: "الحروف الخاصة: H الصامت، وÑ، وJ، وLL الأرجنتينية",
    explanationAr: "توجد 4 حروف مميزة في الإسبانية: 1) حرف H صامت تماماً ولا يُنطق (hola = أولا). 2) حرف Ñ يُنطق 'ني' (mañana = مانيانا). 3) حرف J يُنطق مثل حرف الخاء العربية (jugo = خوغو). 4) حرفا LL و Y في الأرجنتين يُنطقان كصوت 'ش' أو 'ج' خفيفة (yo = شو).",
    points: [
      { es: "hola → /ola/", ar: "حرف H صامت دائماً في بداية ووسط الكلمة" },
      { es: "jugo → خوغو (J = خ)", ar: "حرف J الإسباني يطابق حرف الخاء العربي" },
      { es: "mañana / niño (Ñ = ني)", ar: "حرف Ñ يُنطق مثل ن + ي سريعة" },
    ],
    drills: [
      { promptEn: "What Arabic sound matches the Spanish letter 'J' in 'jugo'?", promptAr: "أي صوت عربي يطابق حرف J في كلمة jugo؟", options: ["حرف الخاء (خ)", "حرف الجيم (ج)", "حرف الحاء (ح)"], correctIndex: 0, whyEn: "Spanish J sounds like Arabic خ.", whyAr: "حرف J في الإسبانية يُنطق مثل الخاء." },
      { promptEn: "How is 'h' pronounced in 'hola'?", promptAr: "كيف يُنطق حرف h في كلمة hola؟", options: ["صامت لا يُنطق", "مثل الهاء", "مثل الحاء"], correctIndex: 0, whyEn: "H is always silent in Spanish.", whyAr: "حرف h صامت تماماً." },
    ],
  },
  "a0-numbers-1-10": {
    titleAr: "الأرقام من 1 إلى 10 وطريقة استخدامها البسيطة",
    explanationAr: "الأرقام من 1 إلى 10 هي الأساس لكل شيء: uno (1), dos (2), tres (3), cuatro (4), cinco (5), seis (6), siete (7), ocho (8), nueve (9), diez (10). الأرقام من 2 إلى 10 لا تتغير أبداً سواء كان المعدود مذكراً أو مؤنثاً.",
    points: [
      { es: "1–5: uno, dos, tres, cuatro, cinco", ar: "الأرقام من 1 إلى 5" },
      { es: "6–10: seis, siete, ocho, nueve, diez", ar: "الأرقام من 6 إلى 10" },
      { es: "dos cafés / tres libros", ar: "الرقم يسبق الاسم مباشرة كما في الإنجليزية" },
    ],
    drills: [
      { promptEn: "What is '5' in Spanish?", promptAr: "ما هو الرقم 5 بالإسبانية؟", options: ["cinco", "cuatro", "seis"], correctIndex: 0, whyEn: "cinco = 5.", whyAr: "cinco تعني 5." },
      { promptEn: "What is '10' in Spanish?", promptAr: "ما هو الرقم 10 بالإسبانية؟", options: ["diez", "dos", "nueve"], correctIndex: 0, whyEn: "diez = 10.", whyAr: "diez تعني 10." },
    ],
  },
  "a0-magic-words": {
    titleAr: "كلمات المجاملة الأساسية: شكراً، من فضلك، عفواً",
    explanationAr: "بـ 5 كلمات فقط يمكنك التعامل بأدب في أي مكان: ¡Hola! (أهلاً)، Por favor (من فضلك)، Gracias (شكراً)، De nada (عفواً / على الرحب)، Perdón (آسف / لو سمحت)، ¡Chau! أو ¡Adiós! (مع السلامة).",
    points: [
      { es: "Por favor / Gracias", ar: "من فضلك / شكراً" },
      { es: "De nada", ar: "الرد على شكراً (عفواً)" },
      { es: "¡Chau! / ¡Adiós!", ar: "وداعاً (تشاو شائعة جداً في الأرجنتين)" },
    ],
    drills: [
      { promptEn: "When someone says 'Gracias', you reply:", promptAr: "عندما يقول لك شخص Gracias، ترد عليه بـ:", options: ["De nada", "Por favor", "Adiós"], correctIndex: 0, whyEn: "De nada = you're welcome.", whyAr: "De nada تعني عفواً / على الرحب." },
      { promptEn: "How do you say 'Water, please'?", promptAr: "كيف تقول 'ماء، من فضلك'؟", options: ["Agua, por favor", "Agua, gracias", "Agua, perdón"], correctIndex: 0, whyEn: "por favor = please.", whyAr: "por favor تعني من فضلك." },
    ],
  },
  "a0-pronouns-basics": {
    titleAr: "الضمائر الأساسية: أنا (yo)، أنت (tú / vos)، هو (él)، هي (ella)",
    explanationAr: "نبدأ بأربعة ضمائر فقط: yo (أنا)، tú أو vos في الأرجنتين (أنت)، él (هو)، ella (هي). ولتعريف نفسك بسهولة نستخدم: Yo soy + اسمك (أنا أكون...).",
    points: [
      { es: "Yo soy + [اسمك]", ar: "أنا [اسمك] — أبسط جملة تعريف بالنفس" },
      { es: "tú / vos", ar: "أنتَ / أنتِ (vos في الأرجنتين، tú في إسبانيا)" },
      { es: "él (هو) / ella (هي)", ar: "لاحظ وجود علامة النبرة على él للتفريق بينها وبين الأداة el" },
    ],
    drills: [
      { promptEn: "How do you say 'I am' in Spanish?", promptAr: "كيف تقول 'أنا أكون' بالإسبانية؟", options: ["Yo soy", "Él es", "Tú eres"], correctIndex: 0, whyEn: "Yo soy = I am.", whyAr: "Yo (أنا) + soy (أكون)." },
      { promptEn: "Which pronoun means 'you' in Argentina?", promptAr: "أي ضمير يُستخدم بمعنى 'أنت' في الأرجنتين؟", options: ["vos", "ella", "yo"], correctIndex: 0, whyEn: "Argentina uses vos.", whyAr: "الأرجنتين تستخدم vos بدلاً من tú." },
    ],
  },
  "a0-colors-everyday": {
    titleAr: "ترتيب الصفة بعد الاسم: كتاب أزرق (libro azul)",
    explanationAr: "ميزة رائعة للمتحدثين بالعربية: في الإسبانية تأتي الصفة (مثل اللون) بعد الاسم تماماً كما في اللغة العربية! نقول libro azul (كتاب أزرق) وليس azul libro.",
    points: [
      { es: "libro azul (اسم + صفة)", ar: "كتاب أزرق — نفس ترتيب اللغة العربية تماماً" },
      { es: "café negro / té verde", ar: "قهوة سوداء / شاي أخضر" },
      { es: "rojo, azul, verde, blanco, negro", ar: "أحمر، أزرق، أخضر، أبيض، أسود" },
    ],
    drills: [
      { promptEn: "Where does the color go in Spanish?", promptAr: "أين يقع اللون بالنسبة للاسم في الإسبانية؟", options: ["بعد الاسم (libro azul)", "قبل الاسم دائماً", "لا يوجد ترتيب"], correctIndex: 0, whyEn: "Adjectives follow nouns just like in Arabic.", whyAr: "الصفة تتبع الاسم كما في العربية تماماً." },
      { promptEn: "What does 'té verde' mean?", promptAr: "ما معنى 'té verde'؟", options: ["شاي أخضر", "قهوة سوداء", "كتاب أبيض"], correctIndex: 0, whyEn: "té = tea, verde = green.", whyAr: "té شاي و verde أخضر." },
    ],
  },
  "a0-consonants-cgz": {
    titleAr: "نطق الحروف C و G و Z و Q بوضوح",
    explanationAr: "حرف C مع (a, o, u) يُنطق K مثل café و casa، ومع (e, i) يُنطق S مثل cero و cielo. حرف G مع (a, o, u) يُنطق جيم مصرية مثل gato، ومع (e, i) يُنطق خ مثل gente. وفي مقطعي que و qui يكون حرف U صامتاً تماماً (queso = كيسو).",
    points: [
      { es: "ca/co/cu = ك | ce/ci = س", ar: "الفرق البسيط في نطق حرف C" },
      { es: "ga/go/gu = ج | ge/gi = خ", ar: "الفرق في نطق حرف G" },
      { es: "que / qui (U صامتة)", ar: "queso تُنطق كيسو و quiero تُنطق كييرو" },
    ],
    drills: [
      { promptEn: "How is 'qu' pronounced in 'queso'?", promptAr: "كيف يُنطق المقطع qu في كلمة queso؟", options: ["كـ (صوت K)", "كـو (KW)", "تش"], correctIndex: 0, whyEn: "U is silent in QUE/QUI.", whyAr: "حرف U صامت بعد Q في que و qui." },
      { promptEn: "How does 'g' sound in 'gente'?", promptAr: "كيف يُنطق حرف g في كلمة gente؟", options: ["مثل الخاء (خ)", "مثل الجيم", "صامت"], correctIndex: 0, whyEn: "G before e/i sounds like Arabic خ.", whyAr: "حرف G قبل e أو i يُنطق مثل الخاء." },
    ],
  },
  "a0-numbers-11-20": {
    titleAr: "الأرقام من 11 إلى 20 ونمطها السهل",
    explanationAr: "الأرقام من 11 إلى 15 تنتهي بـ -ce (once, doce, trece, catorce, quince). أما من 16 إلى 19 فتتكون من dieci + الرقم الصغير (dieciséis, diecisiete, dieciocho, diecinueve)، والرقم 20 هو veinte.",
    points: [
      { es: "11–15: once, doce, trece, catorce, quince", ar: "أحد عشر إلى خمسة عشر" },
      { es: "16–19: dieciséis ... diecinueve", ar: "عشرة + ستة ... عشرة + تسعة" },
      { es: "20: veinte", ar: "عشرون" },
    ],
    drills: [
      { promptEn: "What is 20 in Spanish?", promptAr: "ما هو الرقم 20 بالإسبانية؟", options: ["veinte", "doce", "quince"], correctIndex: 0, whyEn: "veinte = 20.", whyAr: "veinte تعني 20." },
      { promptEn: "What is 15 in Spanish?", promptAr: "ما هو الرقم 15 بالإسبانية؟", options: ["quince", "once", "catorce"], correctIndex: 0, whyEn: "quince = 15.", whyAr: "quince تعني 15." },
    ],
  },
  "a0-times-greetings": {
    titleAr: "تحيات اليوم: Buenos días / Buenas tardes / Buenas noches",
    explanationAr: "كلمة día (يوم) مذكرة في الإسبانية لذلك نقول Buenos días (صباح الخير). أما tarde (بعد الظهر) و noche (مساء/ليل) فهما مؤنثتان لذلك نقول Buenas tardes و Buenas noches.",
    points: [
      { es: "Buenos días", ar: "صباح الخير (للمذكر)" },
      { es: "Buenas tardes / Buenas noches", ar: "مساء الخير / تصبح على خير (للمؤنث)" },
      { es: "Hasta luego", ar: "إلى اللقاء لاحقاً" },
    ],
    drills: [
      { promptEn: "Why do we say 'Buenos' in Buenos días but 'Buenas' in Buenas noches?", promptAr: "لماذا نقول Buenos في الصباح و Buenas في المساء؟", options: ["لأن día مذكر و noche مؤنث", "لأنها قاعدة عشوائية", "للمفرد والجمع"], correctIndex: 0, whyEn: "Adjectives match the gender of día (m.) and noche (f.).", whyAr: "الصفة تتبع نوع الاسم: día مذكر و noche مؤنث." },
      { promptEn: "How do you reply to '¿Cómo estás?'", promptAr: "كيف ترد على سؤال ¿Cómo estás؟", options: ["Muy bien, gracias", "Buenos días", "Hasta luego"], correctIndex: 0, whyEn: "Muy bien, gracias = Very well, thank you.", whyAr: "Muy bien, gracias تعني بخير جداً، شكراً." },
    ],
  },
  "a0-articles-gender": {
    titleAr: "التذكير والتأنيث وأدوات التعريف والتنكير (el / la / un / una)",
    explanationAr: "كما في العربية، كل اسم في الإسبانية إما مذكر أو مؤنث. القاعدة الذهبية: الأسماء التي تنتهي بـ -o غالباً مذكرة وتأخذ el / un (مثل el libro)، والتي تنتهي بـ -a غالباً مؤنثة وتأخذ la / una (مثل la casa).",
    points: [
      { es: "el / un (للمفرد المذكر)", ar: "el libro (الكتاب) / un libro (كتاب)" },
      { es: "la / una (للمفرد المؤنث)", ar: "la mesa (الطاولة) / una mesa (طاولة)" },
      { es: "-o → مذكر | -a → مؤنث", ar: "القاعدة الأساسية للتفريق السريع" },
    ],
    drills: [
      { promptEn: "Choose the correct article for 'puerta' (door):", promptAr: "اختر الأداة المناسبة لكلمة puerta (باب):", options: ["la puerta", "el puerta", "un puerta"], correctIndex: 0, whyEn: "puerta ends in -a (feminine) → la.", whyAr: "كلمة puerta تنتهي بـ a فهي مؤنثة وتأخذ la." },
      { promptEn: "How do you say 'a phone'?", promptAr: "كيف تقول 'هاتف' (نكرة)؟", options: ["un teléfono", "una teléfono", "la teléfono"], correctIndex: 0, whyEn: "teléfono ends in -o (masculine) → un.", whyAr: "teléfono مذكر ينتهي بـ o ويأخذ un." },
    ],
  },
  "a0-family-simple": {
    titleAr: "أفراد العائلة وضمير الملكية البسيط (mi)",
    explanationAr: "كلمة mi تعني 'لي / خاصتي' وتُستخدم قبل المذكر والمؤنث المفرد دون تغيير: mi papá (أبي)، mi mamá (أمي)، mi hermano (أخي)، mi hermana (أختي). لاحظ أن تغيير الحرف الأخير من o إلى a يحوّل المذكر لمؤنث.",
    points: [
      { es: "mi papá / mi mamá", ar: "أبي / أمي (mi ثابتة للمذكر والمؤنث)" },
      { es: "hermano / hermana", ar: "أخ / أخت" },
      { es: "amigo / amiga", ar: "صديق / صديقة" },
    ],
    drills: [
      { promptEn: "Translate 'my sister':", promptAr: "ترجم 'أختي':", options: ["mi hermana", "mi hermano", "la hermana"], correctIndex: 0, whyEn: "mi = my, hermana = sister.", whyAr: "mi للملكية و hermana تعني أخت." },
      { promptEn: "Does 'mi' change for feminine nouns?", promptAr: "هل تتغير كلمة mi مع الاسم المؤنث المفرد؟", options: ["لا، تبقى mi كما هي", "نعم تصبح ma", "نعم تصبح mia"], correctIndex: 0, whyEn: "mi is invariable in singular.", whyAr: "mi ثابتة للمذكر والمؤنث المفرد." },
    ],
  },
  "a0-days-week": {
    titleAr: "أيام الأسبوع السبعة في الإسبانية",
    explanationAr: "أيام الأسبوع السبعة في الإسبانية كلها مذكرة وتُكتب بحرف صغير: lunes (الإثنين), martes (الثلاثاء), miércoles (الأربعاء), jueves (الخميس), viernes (الجمعة), sábado (السبت), domingo (الأحد). وعند تحديد يوم معين نضع el قبله: el lunes (في يوم الإثنين).",
    points: [
      { es: "lunes, martes, miércoles, jueves, viernes", ar: "الإثنين إلى الجمعة" },
      { es: "sábado, domingo", ar: "السبت والأحد" },
      { es: "Hoy es... / el lunes", ar: "اليوم هو... / في يوم الإثنين" },
    ],
    drills: [
      { promptEn: "Which day is 'lunes'?", promptAr: "أي يوم هو lunes؟", options: ["الإثنين", "الأحد", "الجمعة"], correctIndex: 0, whyEn: "lunes = Monday.", whyAr: "lunes يعني الإثنين." },
      { promptEn: "How do you say 'on Friday'?", promptAr: "كيف تقول 'في يوم الجمعة'؟", options: ["el viernes", "la viernes", "en viernes"], correctIndex: 0, whyEn: "Days of the week use 'el' for 'on'.", whyAr: "نستخدم الأداة el قبل اليوم بمعنى 'في يوم...'." },
    ],
  },
  "a0-verb-tener": {
    titleAr: "فعل الامتلاك Tengo (أملك / عندي)",
    explanationAr: "فعل Tengo يعني 'عندي / أملك'، ومع 'أنت' يصبح Tienes. وللنفي نضع كلمة no قبله مباشرة: No tengo tiempo (ليس لدي وقت). ونستخدمه أيضاً مع الجوع والعطش: Tengo hambre (أنا جائع)، Tengo sed (أنا عطشان).",
    points: [
      { es: "Tengo / No tengo", ar: "عندي / ليس عندي" },
      { es: "¿Tienes...?", ar: "هل عندك...؟" },
      { es: "Tengo hambre / Tengo sed", ar: "أنا جائع / أنا عطشان" },
    ],
    drills: [
      { promptEn: "How do you say 'I don't have time'?", promptAr: "كيف تقول 'ليس لدي وقت'؟", options: ["No tengo tiempo", "Tengo no tiempo", "No soy tiempo"], correctIndex: 0, whyEn: "Put 'no' right before the verb tengo.", whyAr: "نضع no قبل الفعل مباشرة." },
      { promptEn: "What does 'Tengo sed' mean?", promptAr: "ما معنى 'Tengo sed'؟", options: ["أنا عطشان", "أنا جائع", "أنا متعب"], correctIndex: 0, whyEn: "sed = thirst → I am thirsty.", whyAr: "Tengo sed تعني أنا عطشان." },
    ],
  },
  "a0-verb-querer": {
    titleAr: "التعبير عن الرغبة: Quiero (أريد)",
    explanationAr: "كلمة Quiero (تُنطق كييرو) تعني 'أريد'. يمكنك أن تضع بعدها اسماً مباشرة (Quiero agua = أريد ماءً) أو فعلاً في المصدر (Quiero aprender = أريد أن أتعلم، Quiero hablar = أريد أن أتحدث).",
    points: [
      { es: "Quiero + اسم (Quiero café)", ar: "أريد قهوة" },
      { es: "Quiero + مصدر (Quiero aprender)", ar: "أريد أن أتعلم" },
      { es: "¿Qué quieres?", ar: "ماذا تريد؟" },
    ],
    drills: [
      { promptEn: "Complete: '___ aprender español' (I want to learn Spanish)", promptAr: "أكمل: '___ aprender español' (أريد أن أتعلم الإسبانية):", options: ["Quiero", "Tengo", "Soy"], correctIndex: 0, whyEn: "Quiero = I want.", whyAr: "Quiero تعني أريد." },
      { promptEn: "How do you say 'I want water, please'?", promptAr: "كيف تقول 'أريد ماءً، من فضلك'؟", options: ["Quiero agua, por favor", "Tengo agua, por favor", "Soy agua, por favor"], correctIndex: 0, whyEn: "Quiero + noun + por favor.", whyAr: "نستخدم Quiero ثم الاسم ثم por favor." },
    ],
  },
  "a0-questions-survival": {
    titleAr: "أدوات الاستفهام الأساسية (¿Qué? ¿Dónde? ¿Cómo? ¿Cuánto?)",
    explanationAr: "تبدأ الأسئلة في الإسبانية بعلامة استفهام مقلوبة (¿) وتنتهي بعلامة (?). أهم 4 أدوات للمبتدئ: ¿Qué? (ماذا؟)، ¿Dónde? (أين؟)، ¿Cómo? (كيف؟)، ¿Cuánto? (كم؟). مثال يومي مهم: ¿Dónde está...? (أين يقع...؟) و ¿Cuánto cuesta? (كم سعره؟).",
    points: [
      { es: "¿Qué? / ¿Cómo?", ar: "ماذا؟ / كيف؟" },
      { es: "¿Dónde está...?", ar: "أين يقع / أين يوجد...؟" },
      { es: "¿Cuánto cuesta?", ar: "كم السعر؟" },
    ],
    drills: [
      { promptEn: "Which question asks 'How much does it cost?'", promptAr: "أي سؤال يعني 'كم السعر؟'؟", options: ["¿Cuánto cuesta?", "¿Dónde está?", "¿Qué es?"], correctIndex: 0, whyEn: "Cuánto = how much.", whyAr: "Cuánto تعني كم." },
      { promptEn: "What does '¿Dónde está?' mean?", promptAr: "ما معنى '¿Dónde está؟'؟", options: ["أين يوجد؟", "كيف حالك؟", "ما اسمك؟"], correctIndex: 0, whyEn: "Dónde = where.", whyAr: "Dónde تعني أين." },
    ],
  },

  // ================= A1 =================
  "a1-ave-t1-saludos": {
    titleAr: "الفرق بين المخاطب الودّي (tú) والرسمي (usted) والأبجدية الإسبانية",
    explanationAr: "تفرّق الإسبانية بين مخاطبة الصديق أو الزميل بـ tú، ومخاطبة الأكبر سنًا أو الغريب رسميًا بـ usted (أو حضرتك). كما أن الحروف المتحركة الخمسة (a, e, i, o, u) تنطق بصوت واحد ثابت دائمًا، وحرف h صامت تمامًا (hola تُنطق أولا).",
    points: [
      { es: "¿Cómo te llamas? (tú)", ar: "ما اسمك؟ (ودّي مع الأصدقاء)" },
      { es: "¿Cómo se llama usted?", ar: "ما اسم حضرتك؟ (رسمي)" },
      { es: "hola → /ola/", ar: "حرف h لا يُنطق مطلقاً في الإسبانية" },
    ],
    drills: [
      { promptEn: "Choose the formal way to ask a professor's name:", promptAr: "اختر الصيغة الرسمية لسؤال أستاذك عن اسمه:", options: ["¿Cómo se llama usted?", "¿Cómo te llamas usted?", "¿Cómo te llama tú?"], correctIndex: 0, whyEn: "Usted uses third-person singular verbs + reflexive 'se'.", whyAr: "الضمير الرسمي usted يأخذ الضمير se وتصريف المفرد الغائب llama." },
      { promptEn: "Which letter is silent in 'hola' & 'hasta'?", promptAr: "أي حرف صامت تماماً في hola و hasta؟", options: ["h", "a", "s"], correctIndex: 0, whyEn: "Spanish 'h' is always silent.", whyAr: "حرف h صامت دائماً في الإسبانية." },
    ],
  },
  "a1-ave-t1-datos": {
    titleAr: "المضارع البسيط: llamarse و ser و tener (التعبير عن العمر)",
    explanationAr: "في الإسبانية لا نقول 'أنا عمري كذا' بفعل الكينونة ser، بل نستخدم فعل الامتلاك tener (أنا أملك 24 سنة: Tengo 24 años). وغالباً نحذف الضمائر (yo, tú, él) لأن نهاية الفعل نفسها تدل على الفاعل.",
    points: [
      { es: "Tengo 24 años", ar: "عمري 24 عاماً (باستخدام tener وليس ser)" },
      { es: "Soy / Eres / Es", ar: "أكون / تكون / يكون (من فعل ser)" },
      { es: "Me llamo...", ar: "اسمي... (فعل انعكاسي)" },
    ],
    drills: [
      { promptEn: "How do you say 'I am 20 years old' accurately?", promptAr: "كيف تقول 'عمري 20 سنة' بشكل صحيح؟", options: ["Tengo veinte años", "Soy veinte años", "Estoy veinte años"], correctIndex: 0, whyEn: "Age always uses 'tener'.", whyAr: "العمر يستخدم دائماً فعل tener بمعنى يملك." },
      { promptEn: "Conjugate 'tener' for 'él / ella':", promptAr: "صرّف فعل tener مع هو/هي (él/ella):", options: ["tiene", "tienes", "tengo"], correctIndex: 0, whyEn: "tengo (yo), tienes (tú), tiene (él/ella).", whyAr: "تصريف هو/هي هو tiene." },
    ],
  },
  "a1-ave-t1-paises": {
    titleAr: "أدوات التعريف والتذكير والتأنيث والمهن بدون un/una",
    explanationAr: "أدوات التعريف تتبع الجنس والعدد: el للمذكر المفرد، la للمؤنث المفرد، los لجمع المذكر، las لجمع المؤنث. المهن بعد فعل ser تأتي بدون أداة نكرة (Soy profesora = أنا معلمة) إلا إذا أضفت صفة بعدها.",
    points: [
      { es: "el médico / la médica", ar: "الطبيب / الطبيبة (تطابق التذكير والتأنيث)" },
      { es: "Soy ingeniero (sin 'un')", ar: "أنا مهندس (نحذف un مع المهن)" },
      { es: "Soy un ingeniero excelente", ar: "أداة un تعود عند إضافة صفة" },
    ],
    drills: [
      { promptEn: "Choose the correct translation for 'I am a doctor (f.)':", promptAr: "اختر الترجمة الدقيقة لـ 'أنا طبيبة':", options: ["Soy médica", "Soy una médica", "Estoy médica"], correctIndex: 0, whyEn: "Professions after 'ser' omit un/una unless modified.", whyAr: "المهن بعد ser تأتي بدون un/una ما لم تُوصف بصفة." },
      { promptEn: "Plural of 'la profesora española':", promptAr: "الجمع الصحيح لعبارة la profesora española:", options: ["las profesoras españolas", "los profesoras españolas", "las profesor españoles"], correctIndex: 0, whyEn: "Article, noun, and adjective all pluralize together.", whyAr: "الأداة والاسم والصفة كلها تُجمع وتُؤنث معاً." },
    ],
  },
  "a1-ave-t2-familia": {
    titleAr: "ضمائر الملكية (mi, tu, su, nuestro) وأسماء الإشارة",
    explanationAr: "صفات الملكية في الإسبانية تتبع المملوك في العدد وليس المالك: mi hermano (أخي) ← mis hermanos (إخوتي). أما nuestro/a (لنا) فتتبع المملوك جنساً وعدداً أيضاً (nuestro padre / nuestra madre).",
    points: [
      { es: "mi / mis · tu / tus · su / sus", ar: "لي / لك / له (تُجمع بـ s مع الاسم الجمع)" },
      { es: "este / esta · ese / esa · aquel / aquella", ar: "هذا (قريب) · ذلك (متوسط) · ذاك (بعيد)" },
    ],
    drills: [
      { promptEn: "Select the right phrase for 'my brothers':", promptAr: "اختر الصيغة الصحيحة لـ 'إخوتي':", options: ["mis hermanos", "mi hermanos", "mios hermanos"], correctIndex: 0, whyEn: "Possessives pluralize before plural nouns.", whyAr: "صفة الملكية mi تأخذ s فتصبح mis قبل الجمع." },
      { promptEn: "Complete: '___ hermana vive en Madrid.' (our)", promptAr: "أكمل: 'أختنا تعيش في مدريد' (our):", options: ["Nuestra", "Nuestro", "Nuestros"], correctIndex: 0, whyEn: "hermana is feminine singular → nuestra.", whyAr: "hermana مفرد مؤنث لذلك تأخذ nuestra." },
    ],
  },
  "a1-ave-t2-descripcion": {
    titleAr: "التمييز بين ser و estar و tener في وصف الأشخاص",
    explanationAr: "لوصف السمات الثابتة والشخصية استخدم ser (Es alto, es amable). لوصف تفاصيل الشعر والعينين واللحية استخدم tener (Tiene el pelo negro). لوصف الحالة المزاجية أو المؤقتة استخدم estar (Está contento اليوم).",
    points: [
      { es: "ser + صفة ثابتة / جنسية / مهنة", ar: "الطول والطبع والأصل" },
      { es: "tener + el pelo / los ojos", ar: "الشعر والعيون والشارب" },
      { es: "estar + حالة مؤقتة / مزاج", ar: "سعيد، متعب، مريض الآن" },
    ],
    drills: [
      { promptEn: "Which verb describes eye or hair color?", promptAr: "أي فعل نستخدم لوصف لون العينين أو الشعر؟", options: ["tener (Tiene los ojos verdes)", "ser (Es los ojos verdes)", "estar (Está los ojos verdes)"], correctIndex: 0, whyEn: "Use 'tener' for physical features like hair and eyes.", whyAr: "نستخدم فعل الامتلاك tener للشعر والعيون." },
      { promptEn: "Say 'He is tired today':", promptAr: "كيف نقول 'هو متعب اليوم'؟", options: ["Está cansado hoy", "Es cansado hoy", "Tiene cansado hoy"], correctIndex: 0, whyEn: "Temporary physical/mood states take 'estar'.", whyAr: "التعب حالة مؤقتة فيأخذ estar." },
    ],
  },
  "a1-ave-t3-comidas": {
    titleAr: "أفعال الوجبات اليومية وقاعدة el agua المؤنثة",
    explanationAr: "توجد أفعال خاصة لكل وجبة: desayunar (يفطر)، almorzar/comer (يتغدى)، merendar (يتناول وجبة خفيفة عصراً)، cenar (يتعشى). انتبه: الكلمات المؤنثة التي تبدأ بـ a مشدّدة تأخذ el في المفرد لتسهيل النطق لكنها تبقى مؤنثة في الصفة والجمع: el agua fría / las aguas.",
    points: [
      { es: "el agua fría (اسم مؤنث يأخذ el بالمفرد فقط)", ar: "الماء البارد (الصفة تبقى مؤنثة fría)" },
      { es: "desayunar · almorzar · merendar · cenar", ar: "يفطر · يتغدى · يتصبّر عصراً · يتعشى" },
    ],
    drills: [
      { promptEn: "Choose the correct phrase for 'cold water':", promptAr: "اختر الصيغة النحوية الصحيحة لـ 'الماء البارد':", options: ["el agua fría", "la agua fría", "el agua frío"], correctIndex: 0, whyEn: "'agua' takes 'el' in singular for sound, while adjectives remain feminine ('fría').", whyAr: "تأخذ el لتسهيل النطق، وتبقى الصفة مؤنثة fría." },
      { promptEn: "Which verb means 'to have dinner'?", promptAr: "ما الفعل الخاص بوجبة العشاء؟", options: ["cenar", "desayunar", "almorzar"], correctIndex: 0, whyEn: "cenar = to eat dinner.", whyAr: "cenar تعني يتناول العشاء." },
    ],
  },
  "a1-ave-t3-restaurante": {
    titleAr: "الطلب بأدب في المطاعم باستخدام poner و querer و me das",
    explanationAr: "في المقاهي والمطاعم نستخدم صيغة مهذبة للطلب: «¿Me pone un café, por favor?» (أو في الأرجنتين «¿Me das...?» مع vos). وتُرتّب الوجبات بـ de primero (طبق أول)، de segundo (طبق رئيسي)، de postre (تحلية).",
    points: [
      { es: "¿Me pone / ¿Me das...? ", ar: "هل تعطيني... من فضلك؟" },
      { es: "Quisiera / Quiero pedir...", ar: "أود أن أطلب..." },
    ],
    drills: [
      { promptEn: "Polite restaurant phrasing for dessert:", promptAr: "أي تعبير يشير إلى طبق التحلية؟", options: ["de postre", "de primero", "de cuenta"], correctIndex: 0, whyEn: "'postre' means dessert.", whyAr: "postre تعني الحلوى بعد الأكل." },
      { promptEn: "Which request is more polite?", promptAr: "أي طلب أكثر تهذيباً عند النادل؟", options: ["¿Me trae la carta, por favor?", "Dame la carta ahora.", "La carta aquí."], correctIndex: 0, whyEn: "Question form + 'por favor' conveys courtesy.", whyAr: "صيغة الاستفهام مع por favor هي الألطف." },
    ],
  },
  "a1-ave-t3-gustos": {
    titleAr: "فعل الإعجاب gustar والتوافق (A mí también / tampoco)",
    explanationAr: "الفعل gustar يتصرّف حسب الشيء الذي يعجبك وليس حسبك أنت! إذا أعجبك اسم مفرد أو مصدر فعل نستخدم gusta (Me gusta el café / viajar). وإذا أعجبك اسم جمع نستخدم gustan (Me gustan los libros). للتوافق بالإيجاب قل A mí también، وبالنفي A mí tampoco.",
    points: [
      { es: "Me gusta + مفرد أو فعل مصدر", ar: "يعجبني شيء واحد أو فعل" },
      { es: "Me gustan + اسم جمع", ar: "تعجبني أشياء متعددة" },
      { es: "A mí también / A mí tampoco", ar: "وأنا أيضاً / ولا أنا أيضاً" },
    ],
    drills: [
      { promptEn: "Complete: 'A ellos les ___ las playas de España.'", promptAr: "أكمل: 'تعجبهم شواطئ إسبانيا':", options: ["gustan", "gusta", "gusto"], correctIndex: 0, whyEn: "'las playas' is plural, so use plural 'gustan'.", whyAr: "بما أن الفاعل النحوي (las playas) جمع نختار gustan." },
      { promptEn: "Your friend says 'No me gusta el frío.' You agree:", promptAr: "قال صديقك 'لا يعجبني البرد' وأنت توافقه النفي:", options: ["A mí tampoco.", "A mí también.", "Yo también."], correctIndex: 0, whyEn: "Use 'A mí tampoco' to agree with a negative gustar sentence.", whyAr: "نستخدم A mí tampoco لموافقة جملة منفية بـ gustar." },
    ],
  },
  "a1-ave-t4-ciudad-casa": {
    titleAr: "الوجود (hay) مقابل تحديد المكان (está / están)",
    explanationAr: "نستخدم hay (يوجد — لا تتغير مع الجمع!) للحديث عن وجود شيء غير معرّف أو بعد رقم: Hay un parque / Hay dos bancos. أما لتحديد موقع شيء معرّف ومحدد (بـ el, la, mi) فنستخدم está (مفرد) أو están (جمع): El banco está aquí.",
    points: [
      { es: "hay + un / una / dos / muchos", ar: "يوجد (للكلام العام أو العدد، لا تتغير)" },
      { es: "está / están + el / la / los / mi", ar: "يقع في... (لمكان معروف ومحدّد)" },
    ],
    drills: [
      { promptEn: "Complete: '¿___ una farmacia cerca de aquí?'", promptAr: "أكمل: 'هل توجد صيدلية قريبة من هنا؟'", options: ["Hay", "Está", "Están"], correctIndex: 0, whyEn: "Indefinite existence ('una farmacia') uses 'Hay'.", whyAr: "الاسم النكرة (una farmacia) يأخذ دائماً hay." },
      { promptEn: "Complete: 'Las llaves ___ encima de la mesa.'", promptAr: "أكمل: 'المفاتيح فوق الطاولة':", options: ["están", "hay", "está"], correctIndex: 0, whyEn: "Definite plural subject ('Las llaves') takes 'están'.", whyAr: "المعرفة الجمع (las llaves) تأخذ están." },
    ],
  },
  "a1-ave-t4-direcciones": {
    titleAr: "حروف الجر المكانية وإدغام del و al",
    explanationAr: "العبارات المكانية تتبع بـ de مثل: al lado de (بجانب)، enfrente de (مقابل)، cerca de (قريب من). احذر: عند التقاء de مع el تُدغمان وجوباً إلى del، وعند التقاء a مع el تُدغمان إلى al.",
    points: [
      { es: "de + el = del (al lado del museo)", ar: "إدغام إلزامي أمام المفرد المذكر" },
      { es: "a + el = al (gira al final)", ar: "إدغام إلزامي لـ إلى + الـ المذكر" },
    ],
    drills: [
      { promptEn: "Complete: 'El hotel está enfrente ___ parque.'", promptAr: "أكمل: 'الفندق مقابل الحديقة (el parque)':", options: ["del", "de el", "al"], correctIndex: 0, whyEn: "'de + el' always contracts to 'del'.", whyAr: "يدغم حرف de مع el وجوباً إلى del." },
      { promptEn: "Complete: 'Vamos ___ cine esta noche.' (el cine)", promptAr: "أكمل: 'نذهب إلى السينما':", options: ["al", "a el", "del"], correctIndex: 0, whyEn: "'a + el' always contracts to 'al'.", whyAr: "يدغم a مع el وجوباً إلى al." },
    ],
  },
  "a1-ave-t4-transporte": {
    titleAr: "حروف الجر مع المواصلات (en مقابل a) وتصريف فعل ir",
    explanationAr: "فعل الذهاب ir شاذ: voy, vas, va, vamos, vais, van. للوجهة نضع حرف الجر a (Voy a Madrid)، ولوسيلة النقل نستخدم en (en metro, en tren, en colectivo/bondi)، والاستثناء الوحيد هو السير على الأقدام: a pie.",
    points: [
      { es: "ir + a + المكان", ar: "الذهاب إلى وجهة محددة" },
      { es: "en metro / en tren / en colectivo", ar: "بواسطة وسيلة النقل" },
      { es: "a pie", ar: "مشياً على الأقدام (استثناء)" },
    ],
    drills: [
      { promptEn: "Complete: 'Voy al trabajo ___ metro, y regreso ___ pie.'", promptAr: "أكمل: 'أذهب بالمترو وأعود سيراً على الأقدام':", options: ["en / a", "a / en", "por / con"], correctIndex: 0, whyEn: "Vehicles take 'en'; walking uses 'a pie'.", whyAr: "المترو يأخذ en والمشي على الأقدام يأخذ a pie." },
      { promptEn: "Conjugate 'ir' for 'nosotros':", promptAr: "ما تصريف فعل ir مع الضمير nosotros؟", options: ["vamos", "imos", "voy"], correctIndex: 0, whyEn: "ir in present: voy, vas, va, vamos, vais, van.", whyAr: "التصريف الصحيح هو vamos." },
    ],
  },
  "a1-ave-t5-horarios": {
    titleAr: "إخبار الوقت (Es la مقابل Son las) وأيام الأسبوع",
    explanationAr: "للساعة الواحدة نستخدم المفرد: Es la una. ولكل الساعات الأخرى نستخدم الجمع: Son las dos / Son las ocho. للسؤال 'في أي ساعة؟' نستخدم a la una أو a las + الساعة. أيام الأسبوع تسبَق بـ el ليوم محدد (el lunes) وبـ los للتكرار كل أسبوع (los lunes).",
    points: [
      { es: "Es la una · Son las tres y media", ar: "الساعة الواحدة (مفرد) · الثالثة والنصف (جمع)" },
      { es: "a las ocho · los viernes", ar: "في الثامنة · كل يوم جمعة" },
    ],
    drills: [
      { promptEn: "How do you say 'It is 1:15'?", promptAr: "كيف نقول 'الساعة الواحدة والربع'؟", options: ["Es la una y cuarto", "Son las una y cuarto", "Está la una y cuarto"], correctIndex: 0, whyEn: "1:00–1:59 always uses singular 'Es la una'.", whyAr: "الواحدة هي الساعة الوحيدة التي تأخذ المفرد Es la." },
      { promptEn: "Translate 'I study on Fridays (every Friday)':", promptAr: "ترجم: 'أدرس أيام الجمعة (عادةً)':", options: ["Estudio los viernes", "Estudio el viernes", "Estudio en viernes"], correctIndex: 0, whyEn: "Habitual weekly days use plural definite article 'los'.", whyAr: "التكرار الأسبوعي يستخدم أداة الجمع los." },
    ],
  },
  "a1-ave-t5-rutina": {
    titleAr: "الأفعال الانعكاسية للروتين اليومي وأفعال تغيير الجذر",
    explanationAr: "الأفعال الانعكاسية تضع ضميرها (me, te, se, nos, os, se) قبل الفعل المصرّف: me levanto (أستيقظ). وكثير من أفعال الروتين يتغير جذرها في المضارع (عدا نحن/أنتم): despertarse (e←ie: me despierto)، acostarse (o←ue: me acuesto)، vestirse (e←i: me visto).",
    points: [
      { es: "levantarse → me levanto / te levantas", ar: "أستيقظ / تستيقظ (ضمير انعكاسي قبل الفعل)" },
      { es: "acostarse (o→ue) → me acuesto", ar: "أنام / آوي للفراش" },
      { es: "vestirse (e→i) → me visto", ar: "أرتدي ملابسي" },
    ],
    drills: [
      { promptEn: "Complete: 'Yo ___ a las siete todos los días.' (despertarse)", promptAr: "أكمل: 'أنا أستيقظ الساعة السابعة كل يوم':", options: ["me despierto", "despierto me", "me desperto"], correctIndex: 0, whyEn: "despertarse has e→ie stem change and pronoun 'me' before the verb.", whyAr: "الضمير me يسبق الفعل ويتحول الجذر e إلى ie." },
      { promptEn: "Choose the correct nosotros form of 'acostarse':", promptAr: "اختر التصريف الصحيح مع nosotros للفعل acostarse:", options: ["nos acostamos", "nos acuestamos", "se acostamos"], correctIndex: 0, whyEn: "nosotros/vosotros keep the regular stem 'o' without stem change.", whyAr: "مع nosotros لا يتغير الجذر فيبقى nos acostamos." },
    ],
  },
  "a1-ave-t6-tiempo-libre": {
    titleAr: "الفرق بين jugar a و tocar و hacer مع الهوايات",
    explanationAr: "للألعاب والرياضات ذات الكرة أو التنافس نستخدم jugar a (juego al fútbol — لاحظ u←ue و al). للآلات الموسيقية نستخدم فعل tocar بدون حرف الجر a (toco la guitarra). للأنشطة الرياضية الفردية أو اللياقة نستخدم hacer (hago natación / yoga).",
    points: [
      { es: "jugar al tenis / al fútbol (u→ue)", ar: "يلعب رياضة أو لعبة" },
      { es: "tocar el piano / la guitarra (sin 'a')", ar: "يعزف على آلة موسيقية" },
      { es: "hacer yoga / senderismo", ar: "يمارس نشاطاً بدنياً" },
    ],
    drills: [
      { promptEn: "Complete: 'Mi hermano ___ el violín y ___ al ajedrez.'", promptAr: "أكمل: 'أخي يعزف الكمان ويلعب الشطرنج':", options: ["toca / juega", "juega / toca", "hace / toca"], correctIndex: 0, whyEn: "tocar = musical instrument; jugar a = game/sport.", whyAr: "tocar للآلات الموسيقية و jugar للألعاب." },
      { promptEn: "What is wrong with 'Toco al piano'?", promptAr: "ما الخطأ في جملة Toco al piano؟", options: ["tocar doesn't take preposition 'a' for instruments", "piano is feminine", "tocar needs 'en'"], correctIndex: 0, whyEn: "Say 'toco el piano' directly without 'a'.", whyAr: "فعل tocar يأخذ الآلة مباشرة بدون حرف الجر a." },
    ],
  },
  "a1-ave-t6-planes": {
    titleAr: "التعبير عن المستقبل القريب بـ ir a + المصدر",
    explanationAr: "للتحدث عن خطط المستقبل القريب نصرّف فعل ir في المضارع (voy, vas, va, vamos, vais, van) ثم حرف الجر a ثم الفعل في المصدر بدون تصريف: Voy a estudiar español (سأدرس الإسبانية). وللاتفاق على موعد لقاء نستخدم فعل quedar.",
    points: [
      { es: "ir + a + infinitivo", ar: "سوف + فعل (للمستقبل القريب والخطط)" },
      { es: "¿Quedamos el sábado?", ar: "هل نلتقي / نتفق على موعد يوم السبت؟" },
    ],
    drills: [
      { promptEn: "Translate 'We are going to travel to Córdoba':", promptAr: "ترجم: 'سنسافر إلى قرطبة':", options: ["Vamos a viajar a Córdoba", "Vamos viajar a Córdoba", "Vamos a viajamos a Córdoba"], correctIndex: 0, whyEn: "Always use 'ir + a + infinitive'.", whyAr: "القاعدة دائماً: تصريف ir + a + المصدر." },
      { promptEn: "Conjugate 'tú/vos' plan: 'What are you going to do?'", promptAr: "اختر الصيغة الصحيحة: 'ماذا ستفعل؟'", options: ["¿Qué vas a hacer?", "¿Qué va hacer?", "¿Qué haces ir?"], correctIndex: 0, whyEn: "'vas a + hacer' keeps second verb in infinitive.", whyAr: "الفعل الثاني بعد a يبقى مصدراً (hacer)." },
    ],
  },

  // ================= A2 =================
  "a2-ave-t1-experiencias": {
    titleAr: "الماضي القريب / التجارب (Pretérito perfecto) واسم المفعول الشاذ",
    explanationAr: "نستخدم Pretérito perfecto (تصريف haber: he, has, ha, hemos, habéis, han + اسم المفعول) للتحدث عن تجارب الحياة دون تاريخ محدد (alguna vez, nunca, ya) أو فترات لم تنتهِ بعد (hoy, esta semana). انتبه لأسماء المفعول الشاذة: hacer→hecho, ver→visto, escribir→escrito, decir→dicho.",
    points: [
      { es: "he / has / ha / hemos + participio (-ado / -ido)", ar: "التجارب أو ما حدث اليوم / هذا الأسبوع" },
      { es: "hecho · visto · escrito · dicho · abierto", ar: "أشهر أسماء المفعول الشاذة" },
    ],
    drills: [
      { promptEn: "Complete: '¿Alguna vez ___ paella?' (comer)", promptAr: "أكمل: 'هل أكلت باييا من قبل؟'", options: ["has comido", "has comiendo", "comiste hoy"], correctIndex: 0, whyEn: "'alguna vez' triggers pretérito perfecto (haber + -ado/-ido).", whyAr: "السؤال عن تجربة حياة بـ alguna vez يأخذ has comido." },
      { promptEn: "Past participle of 'escribir' & 'hacer':", promptAr: "اسم المفعول الصحيح من escribir و hacer:", options: ["escrito y hecho", "escribido y hacido", "escribto y hechido"], correctIndex: 0, whyEn: "Both are essential irregular participles.", whyAr: "كلاهما شاذ في الإسبانية: escrito و hecho." },
    ],
  },
  "a2-ave-t1-trayectoria": {
    titleAr: "المدة الزمنية: منذ نقطة بداية (desde) مقابل منذ مدة (desde hace)",
    explanationAr: "نستخدم desde أمام نقطة زمنية محددة أو تاريخ (desde 2021، desde enero). ونستخدم desde hace أمام مدة زمنية (desde hace dos años = منذ سنتين). وفي الحالتين يبقى الفعل في المضارع لأن الحدث ما زال مستمراً حتى الآن!",
    points: [
      { es: "Vivo aquí desde 2022", ar: "desde + تاريخ أو لحظة بداية" },
      { es: "Estudio español desde hace tres meses", ar: "desde hace + مقدار المدة الزمنية" },
    ],
    drills: [
      { promptEn: "Choose the right connector: 'Trabajo aquí ___ cinco años.'", promptAr: "اختر الرابط الصحيح: 'أعمل هنا منذ خمس سنوات':", options: ["desde hace", "desde", "hace desde"], correctIndex: 0, whyEn: "'cinco años' is a duration → 'desde hace'.", whyAr: "المدة المعدودة تأخذ desde hace." },
      { promptEn: "Complete: 'Aprendo español ___ septiembre.'", promptAr: "أكمل: 'أتعلم الإسبانية منذ شهر سبتمبر':", options: ["desde", "desde hace", "durante"], correctIndex: 0, whyEn: "'septiembre' is a starting point → 'desde'.", whyAr: "التاريخ أو الشهر المحدد يأخذ desde." },
    ],
  },
  "a2-ave-t3-biografias": {
    titleAr: "الماضي البسيط المنتهي (Pretérito indefinido)",
    explanationAr: "يُستخدم Pretérito indefinido للأحداث المنتهية في وقت ماضٍ مغلق تماماً (ayer, en 1995, el año pasado). الأفعال الشاذة في هذا الزمن لا تأخذ علامات نبرة (tilde): ser/ir (fui, fue), estar (estuve, estuvo), tener (tuve, tuvo), hacer (hice, hizo).",
    points: [
      { es: "Ayer · en 2010 · el mes pasado", ar: "ظروف زمنية مغلقة تستدعي indefinido" },
      { es: "fui / estuve / tuve / hice", ar: "جذور شاذة بدون علامة تشديد" },
    ],
    drills: [
      { promptEn: "Complete: 'El año pasado ___ (ir) a Buenos Aires.' (yo)", promptAr: "أكمل: 'العام الماضي ذهبت إلى بوينس آيرس':", options: ["fui", "he ido", "iba"], correctIndex: 0, whyEn: "Closed past time 'el año pasado' takes preterite 'fui'.", whyAr: "العام الماضي زمن منتهٍ مغلق فيأخذ fui." },
      { promptEn: "Preterite 3rd-person singular of 'hacer':", promptAr: "تصريف hacer في الماضي التام مع هو/هي:", options: ["hizo", "hació", "hicó"], correctIndex: 0, whyEn: "'c' changes to 'z' before 'o' in 'hizo'.", whyAr: "يتغير حرف c إلى z للحفاظ على النطق فتصبح hizo." },
    ],
  },
  "a2-ave-t3-perfecto-indefinido": {
    titleAr: "متى نختار الماضي القريب (perfecto) ومتى الماضي المغلق (indefinido)؟",
    explanationAr: "راقب الإطار الزمني: إذا كنت ما زلت داخل الفترة (hoy اليوم، esta semana هذا الأسبوع) يستخدم منهج AVE القياسي Pretérito perfecto (Hoy he comido...). وإذا انتهت الفترة الزمنية تماماً (ayer أمس، el lunes pasado) فاستخدم indefinido (Ayer comí...).",
    points: [
      { es: "Esta semana he visto una película", ar: "إطار زمني لم ينتهِ بعد" },
      { es: "La semana pasada vi una película", ar: "إطار زمني انتهى تماماً" },
    ],
    drills: [
      { promptEn: "Choose correctly: 'Ayer por la tarde ___ con mi amigo.'", promptAr: "اختر الصيغة الصحيحة: 'أمس عصراً تحدثت مع صديقي':", options: ["hablé", "he hablado", "hablo"], correctIndex: 0, whyEn: "'Ayer' is finished time → indefinido 'hablé'.", whyAr: "كلمة ayer تدل على زمن انتهى، فتأخذ hablé." },
      { promptEn: "In AVE Spain Spanish: 'Hoy ___ mucho trabajo.'", promptAr: "في الإسبانية القياسية AVE: 'اليوم كان لدي عمل كثير':", options: ["he tenido", "tuve ayer", "tendré"], correctIndex: 0, whyEn: "'Hoy' is an open present time window → he tenido.", whyAr: "اليوم فترة لم تنتهِ بعد فتأخذ he tenido." },
    ],
  },
  "a2-ave-t2-compras": {
    titleAr: "فعل ملاءمة الملابس (quedar) ومقاسات الشراء",
    explanationAr: "يعمل فعل quedar مثل gustar، أي يتطابق مع قطعة الملابس وليس معك: إذا كانت مفرداً قل Esta camisa me queda grande، وإذا كانت جمعاً قل Estos pantalones me quedan bien. تُستخدم talla لمقاس الملابس وnúmero لمقاس الأحذية.",
    points: [
      { es: "Me queda bien / corta / estrecha (مفرد)", ar: "تناسبني / قصيرة / ضيقة" },
      { es: "Me quedan grandes (جمع) · talla vs. número", ar: "مقاس الملابس talla والأحذية número" },
    ],
    drills: [
      { promptEn: "Complete: 'Estos zapatos me ___ pequeños.'", promptAr: "أكمل: 'هذه الأحذية ضيقة/صغيرة عليّ':", options: ["quedan", "queda", "quedo"], correctIndex: 0, whyEn: "'Los zapatos' is plural → 'quedan'.", whyAr: "الفاعل (الأحذية) جمع، لذا يتطابق الفعل ليصبح quedan." },
      { promptEn: "Which word asks for shoe size?", promptAr: "ما الكلمة المستخدمة لمقاس الأحذية؟", options: ["número", "talla", "metro"], correctIndex: 0, whyEn: "talla = clothing; número = shoes.", whyAr: "تُستخدم número لمقاس الحذاء." },
    ],
  },
  "a2-ave-t2-pronombres": {
    titleAr: "ضمائر المفعول به المباشر (lo, la, los, las) والمقارنات الشاذة",
    explanationAr: "لتفادي تكرار الاسم، نستبدله بـ lo (مذكر مفرد)، la (مؤنث مفرد)، los (مذكر جمع)، las (مؤنث جمع). يوضع الضمير قبل الفعل المصرّف (La compro = أشتريها)، أو يُلصق بنهاية المصدر أو الأمر المثبت (Voy a comprarla / Cómprala). المقارنات الشاذة: bueno→mejor، malo→peor.",
    points: [
      { es: "lo / la / los / las قبل الفعل المصرّف", ar: "¿La camisa? La quiero / Voy a comprarla" },
      { es: "bueno → mejor · malo → peor", ar: "أفضل / أسوأ (بدون más)" },
    ],
    drills: [
      { promptEn: "Replace 'el vestido' (m.sg): '¿Compras el vestido? Sí, ___ compro.'", promptAr: "استبدل الفستان (مذكر مفرد) بضمير:", options: ["lo", "la", "le"], correctIndex: 0, whyEn: "el vestido is masculine singular → lo.", whyAr: "المذكر المفرد يأخذ الضمير lo." },
      { promptEn: "Correct comparative of 'bueno':", promptAr: "صيغة التفضيل الصحيحة لـ bueno (جيد):", options: ["mejor", "más bueno", "buenísimo más"], correctIndex: 0, whyEn: "Never say 'más bueno' for quality — use 'mejor'.", whyAr: "نقول mejor وليس más bueno." },
    ],
  },
  "a2-ave-t2-servicios": {
    titleAr: "صيغ الطلب شديد التهذيب (Quisiera و ¿Podría...?) وتعبير tardar en",
    explanationAr: "عند طلب خدمات، يبدو استخدام Quisiera + مصدر (أودّ) أو ¿Podría + مصدر؟ (هل يمكنك؟) أكثر لباقة من Quiero. كما يعني فعل tardar en + مصدر 'يستغرق وقتاً لعمل شيء'.",
    points: [
      { es: "Quisiera cambiar este billete", ar: "أود استبدال هذه التذكرة (تهذيب عالٍ)" },
      { es: "¿Podría ayudarme? · tardar en + inf.", ar: "هل تتكرم بمساعدتي؟ · يستغرق وقتاً في" },
    ],
    drills: [
      { promptEn: "Most polite way to ask for a receipt:", promptAr: "ألطف طريقة لطلب الفاتورة/الإيصال:", options: ["¿Podría darme el recibo, por favor?", "Dame el recibo ya.", "Quiero recibo ahora."], correctIndex: 0, whyEn: "Conditional '¿Podría...?' is polite service etiquette.", whyAr: "صيغة الشرط ¿Podría...؟ هي الأعلى لباقة." },
      { promptEn: "Preposition after 'tardar' before a verb:", promptAr: "ما حرف الجر المستخدم بعد tardar قبل المصدر؟", options: ["en (Tarda diez minutos en llegar)", "por", "de"], correctIndex: 0, whyEn: "Always say 'tardar + time + en + infinitive'.", whyAr: "نستخدم en: يستغرق 10 دقائق ليصل." },
    ],
  },
  "a2-ave-t4-viajes": {
    titleAr: "الالتزام والإلزام العام والخاص (hay que / tener que / poder)",
    explanationAr: "للقواعد العامة التي تشمل الجميع دون تحديد شخص نستخدم hay que + مصدر (Hay que llevar pasaporte = يجب إحضار الجواز). أما لإلزام شخص محدد فنصرّف tener que + مصدر (Tengo que salir = يجب أن أخرج). وللإمكانية أو السماح نستخدم poder + مصدر.",
    points: [
      { es: "Hay que + infinitivo", ar: "يجب (قاعدة عامة للجميع)" },
      { es: "Tener que + infinitivo", ar: "يجب عليّ / عليك (شخص محدد)" },
    ],
    drills: [
      { promptEn: "Complete general airport rule: '___ facturar el equipaje antes.'", promptAr: "أكمل القاعدة العامة للمطار: 'يجب تسليم الأمتعة مسبقاً':", options: ["Hay que", "Tengo que", "Puedo que"], correctIndex: 0, whyEn: "Impersonal general rules take 'Hay que'.", whyAr: "القواعد العامة تأخذ hay que بدون شخص محدد." },
      { promptEn: "Complete personal need: 'Mañana yo ___ madrugar.'", promptAr: "أكمل: 'غداً يجب أن أستيقظ باكراً':", options: ["tengo que", "hay que", "tiene"], correctIndex: 0, whyEn: "Specific subject 'yo' uses 'tengo que'.", whyAr: "بوجود الفاعل yo نصرّف tener فتصبح tengo que." },
    ],
  },
  "a2-ave-t4-imperfecto": {
    titleAr: "الماضي الناقص / المستمر (Pretérito imperfecto)",
    explanationAr: "يُستخدم Imperfecto لوصف خلفية الماضي والأعمار والطقس والعادات المتكررة قديماً ('كنتُ أفعل'). نهايات أفعال -ar هي (-aba, -abas, -aba, -ábamos, -aban)، وأفعال -er/-ir هي (-ía, -ías, -ía, -íamos, -ían). ولا يوجد فيه سوى 3 أفعال شاذة فقط في اللغة كلها: ser (era), ir (iba), ver (veía)!",
    points: [
      { es: "-ar → -aba · -er/-ir → -ía", ar: "عادات وأوصاف الماضي المستمرة" },
      { es: "era (ser) · iba (ir) · veía (ver)", ar: "الأفعال الشاذة الثلاثة الوحيدة!" },
    ],
    drills: [
      { promptEn: "Complete childhood habit: 'Cuando era niño, siempre ___ en bicicleta.' (ir)", promptAr: "أكمل عن عادة الطفولة: 'عندما كنت طفلاً كنت أذهب بالدراجة':", options: ["iba", "fui", "voy"], correctIndex: 0, whyEn: "'ir' in imperfect is irregular 'iba'.", whyAr: "الماضي الناقص الشاذ من ir هو iba." },
      { promptEn: "How many irregular verbs exist in the entire imperfect tense?", promptAr: "كم عدد الأفعال الشاذة في زمن الماضي الناقص كله؟", options: ["Only 3 (ser, ir, ver)", "Over 25", "None at all"], correctIndex: 0, whyEn: "Only ser, ir, and ver are irregular in imperfecto.", whyAr: "فقط 3 أفعال في كل اللغة: ser و ir و ver." },
    ],
  },
  "a2-ave-t4-clima": {
    titleAr: "وصف الطقس وقاعدة الجملة الشرطية الأولى (si + presente)",
    explanationAr: "نستخدم hace + اسم لحالات الطقس المحسوسة (hace frío, calor, sol, viento)، و hay + اسم للظواهر المرئية (hay nubes, niebla)، أو أفعالاً مباشرة (llueve تمطر، nieva تثلج). انتبه لقاعدة ذهبية: لا تضع المستقبل أبداً بعد كلمة si الشرطية — نضع المضارع بعدها: Si hace sol, iremos al parque.",
    points: [
      { es: "Hace calor/frío · Hay niebla · Llueve", ar: "الجو حار/بارد · يوجد ضباب · تمطر" },
      { es: "Si + مضارع, مستقبل (لا مستقبل بعد si)", ar: "إذا أشرقت الشمس، سنذهب" },
    ],
    drills: [
      { promptEn: "Fix the future conditional after 'si':", promptAr: "اختر الجملة الشرطية الصحيحة (بعد si):", options: ["Si llueve mañana, me quedo en casa.", "Si lloverá mañana, me quedo en casa.", "Si llovía mañana, me quedaré."], correctIndex: 0, whyEn: "Never place future tense directly after 'si'.", whyAr: "لا يُستخدم المستقبل أبداً مباشرة بعد si." },
      { promptEn: "Which verb describes sun, heat, or wind?", promptAr: "أي فعل نستخدم مع الشمس والحر والبرد والرياح؟", options: ["hace", "hay", "tiene"], correctIndex: 0, whyEn: "Say 'hace sol / frío / calor / viento'.", whyAr: "نستخدم hace للطقس مثل hace sol / frío." },
    ],
  },
  "a2-ave-t4-normas": {
    titleAr: "أسلوب المنع والسماح غير الشخصي بـ se",
    explanationAr: "للتعبير عن القوانين والتعليمات العامة نستخدم: se puede + مصدر (مسموح / يمكنك)، no se puede + مصدر (ممنوع)، está prohibido + مصدر (محظور)، está permitido + مصدر (مسموح به).",
    points: [
      { es: "Se puede / No se puede + infinitivo", ar: "يمكن / لا يمكن (تعليمات عامة)" },
      { es: "Está prohibido fumar aquí", ar: "ممنوع التدخين هنا" },
    ],
    drills: [
      { promptEn: "Translate 'Photos are not allowed here':", promptAr: "ترجم: 'غير مسموح بالتقاط الصور هنا':", options: ["No se puede hacer fotos aquí", "No puedes que fotos aquí", "Prohibido se hacer fotos"], correctIndex: 0, whyEn: "Use 'no se puede + infinitive' for general prohibitions.", whyAr: "للمنع العام نستخدم no se puede + المصدر." },
      { promptEn: "Choose correct phrasing with 'está prohibido':", promptAr: "اختر الصياغة الصحيحة مع está prohibido:", options: ["Está prohibido aparcar", "Está prohibido aparcando", "Se prohibido aparcar"], correctIndex: 0, whyEn: "'Está prohibido' always takes an infinitive.", whyAr: "يأتي بعده الفعل في المصدر aparcar." },
    ],
  },
  "a2-ave-t5-opiniones": {
    titleAr: "التعبير عن الرأي المثبت بالمضارع الإخباري (Creo que + indicativo)",
    explanationAr: "عندما تعبّر عن رأيك بإيجابية باستخدام creo que أو pienso que أو me parece que (أظن أن)، نستخدم الفعل بعدها في الصيغة الإخبارية العادية (Indicativo) وليس المنصوب: Creo que es verdad. وتذكّر الفرق بين Yo también (للفعل العادي) و A mí también (بعد gustar/parecer).",
    points: [
      { es: "Creo que / Pienso que + Indicativo", ar: "أعتقد أن... (الخبر المثبت يأخذ إخباري)" },
      { es: "Yo también vs. A mí también", ar: "موافقة الأفعال العادية vs. أفعال مثل gustar" },
    ],
    drills: [
      { promptEn: "Complete: 'Creo que esta película ___ muy buena.'", promptAr: "أكمل: 'أعتقد أن هذا الفيلم رائع جداً':", options: ["es", "sea", "sería que"], correctIndex: 0, whyEn: "Affirmative opinion triggers indicative 'es'.", whyAr: "الرأي المثبت يأخذ الفعل الإخباري es." },
      { promptEn: "Friend: 'Me parece una gran idea.' You agree:", promptAr: "صديقك: 'تبدو لي فكرة رائعة'. توافقه:", options: ["A mí también", "Yo también", "A yo también"], correctIndex: 0, whyEn: "'parecer' uses indirect object 'a mí también'.", whyAr: "الفعل parecer يعمل مثل gustar فيأخذ A mí también." },
    ],
  },
  "a2-ave-t5-secuencias": {
    titleAr: "روابط تسلسل السرد وفعل التوصية recomendar (e←ie)",
    explanationAr: "لتنظيم سرد قصتك استخدم: al principio (في البداية)، primero (أولاً)، luego / después (بعد ذلك)، más tarde (لاحقاً)، al final / por fin (في النهاية). وفعل recomendar يتحول جذره من e إلى ie: recomiendo, recomiendas, recomienda.",
    points: [
      { es: "Al principio → luego → al final", ar: "في البداية ← ثم ← في النهاية" },
      { es: "recomendar → te recomiendo visitar", ar: "أنصحك بـ (مع تحويل e←ie)" },
    ],
    drills: [
      { promptEn: "Conjugate 'yo recomendar':", promptAr: "صرّف فعل recomendar مع أنا (yo):", options: ["recomiendo", "recomendo", "recomiende"], correctIndex: 0, whyEn: "e→ie stem change gives 'recomiendo'.", whyAr: "يتحول الجذر e إلى ie فتصبح recomiendo." },
      { promptEn: "Which connector finishes a story?", promptAr: "أي رابط يُختم به تسلسل القصة؟", options: ["por fin / al final", "al principio", "primero"], correctIndex: 0, whyEn: "'al final / por fin' closes a narrative.", whyAr: "al final أو por fin تعني في النهاية." },
    ],
  },
  "a2-ave-t6-sentimientos": {
    titleAr: "أفعال تغيّر المشاعر: ponerse و sentirse و dar",
    explanationAr: "نستخدم ponerse + صفة للتغير المفاجئ في المزاج (Me pongo nervioso عند التوتر)، و sentirse + صفة أو حال للشعور العميق (Me siento feliz أشعر بالسعادة)، و dar + اسم مثل الخوف أو الخجل (Me da miedo يخيفني — يعمل مثل gustar).",
    points: [
      { es: "ponerse + صفة (تغيّر مفاجئ)", ar: "أصبحُ متوتراً / حزيناً فجأة" },
      { es: "sentirse + صفة · dar + miedo / alegría", ar: "أشعر بـ... · يسبب لي خوفاً / فرحاً" },
    ],
    drills: [
      { promptEn: "Translate 'Spiders scare me (give me fear)':", promptAr: "ترجم: 'العناكب تخيفني':", options: ["Las arañas me dan miedo", "Las arañas me ponen miedo", "Me siento miedo"], correctIndex: 0, whyEn: "Use 'dar miedo' matching plural subject ('dan').", whyAr: "نستخدم dar miedo وتتطابق مع الجمع dan." },
      { promptEn: "How do you say 'I feel happy today'?", promptAr: "كيف تقول 'أشعر بسعادة اليوم'؟", options: ["Me siento feliz hoy", "Me doy feliz hoy", "Me sienta feliz"], correctIndex: 0, whyEn: "'sentirse' conjugates reflexively: me siento.", whyAr: "فعل sentirse انعكاسي فيصبح me siento." },
    ],
  },
  "a2-ave-t6-salud-imperativo": {
    titleAr: "فعل الألم doler (o←ue) وصيغة الأمر المثبت والمنفي",
    explanationAr: "للتعبير عن الألم نستخدم doler مثل gustar مع أداة التعريف (وليس mi!): Me duele la cabeza (يؤلمني رأسي) أو Me duelen los pies (تؤلمني قدماي). في الأمر المثبت مع tú نستخدم تصريف الغائب (toma, bebe) مع 8 أفعال شاذة (ven, di, sal, haz, ten, ve, pon, sé). أما الأمر المنفي وأمر usted فيستخدمان جذر المنصوب (No bebas).",
    points: [
      { es: "Me duele la espalda / Me duelen los ojos", ar: "تؤلمني... (بدون mi أمام أعضاء الجسم)" },
      { es: "Toma agua (مثبت) vs. No tomes café (منفي)", ar: "الأمر المنفي يستخدم صيغة المنصوب" },
    ],
    drills: [
      { promptEn: "Complete: 'A ella le ___ las muelas desde ayer.' (doler)", promptAr: "أكمل: 'تؤلمها أسنانها منذ أمس':", options: ["duelen", "duele", "dolen"], correctIndex: 0, whyEn: "o→ue stem change + plural noun 'las muelas' → 'duelen'.", whyAr: "الألم لجمع مؤنث (las muelas) يأخذ duelen." },
      { promptEn: "Choose the negative command for 'tú' (beber):", promptAr: "اختر الأمر المنفي الصحيح لـ 'لا تشرب' مع tú:", options: ["No bebas", "No bebe", "No bebes"], correctIndex: 0, whyEn: "All negative commands use the subjunctive: 'no bebas'.", whyAr: "الأمر المنفي دائماً يأخذ صيغة المنصوب: no bebas." },
    ],
  },

  // ================= B1 =================
  "b1-ave-t1-encuentros": {
    titleAr: "التعبير عن العادات واستمرارها وانقطاعها (soler, seguir, dejar de)",
    explanationAr: "للعادات المتكررة نستخدم soler (o←ue) + مصدر (Suelo leer = أعتاد القراءة). لاستمرار فعلٍ ما حتى الآن نستخدم seguir + صيغة الحال -ndo (Sigo viviendo aquí = ما زلت أعيش هنا). وللتوقف عن عادة نستخدم dejar de + مصدر.",
    points: [
      { es: "soler (o→ue) + inf.", ar: "يعتاد على فعل شيء" },
      { es: "seguir + gerundio (-ando/-iendo)", ar: "ما زال مستمراً في..." },
      { es: "dejar de + inf.", ar: "يتوقف / يقلع عن..." },
    ],
    drills: [
      { promptEn: "Complete: 'Todavía ___ estudiando arquitectura.'", promptAr: "أكمل: 'ما زلت أدرس الهندسة المعمارية':", options: ["sigo", "suelo", "dejo de"], correctIndex: 0, whyEn: "'seguir + gerund' indicates an ongoing action.", whyAr: "seguir + الصيغة المستمرة تعبر عن استمرار الحدث." },
      { promptEn: "Say 'He quit smoking last year':", promptAr: "كيف تقول 'توقف عن التدخين العام الماضي'؟", options: ["Dejó de fumar el año pasado", "Dejó fumar el año pasado", "Solió de fumar"], correctIndex: 0, whyEn: "Always include 'de': dejar de + infinitive.", whyAr: "الفعل يحتاج حرف الجر de: dejó de fumar." },
    ],
  },
  "b1-ave-t2-cambios": {
    titleAr: "المدة المستمرة (llevar + gerundio) والماضي القريب جداً (acabar de)",
    explanationAr: "للتعبير عن مدة مستمرة حتى الآن نستخدم llevar + المدة + الفعل بصيغة -ndo (Llevo dos horas esperando = أنتظر منذ ساعتين). وإذا كان الشيء لم يحدث طوال مدة نستخدم llevar + المدة + sin + مصدر. أما acabar de + مصدر فتعني 'تَوّاً فعلت' (Acabo de llegar = وصلت للتو).",
    points: [
      { es: "Llevo tres años aprendiendo español", ar: "أمضيتُ ثلاث سنوات في التعلّم وما زلت" },
      { es: "Acabo de llegar a casa", ar: "وصلتُ إلى المنزل للتو" },
    ],
    drills: [
      { promptEn: "Translate 'I have just finished the lesson':", promptAr: "ترجم: 'لقد أنهيت الدرس للتو':", options: ["Acabo de terminar la lección", "Acabo terminar la lección", "Llevo terminado la lección"], correctIndex: 0, whyEn: "'acabar de + infinitive' means 'have just done'.", whyAr: "التركيب الصحيح هو acabar de + المصدر." },
      { promptEn: "Complete: 'Llevamos un mes ___ hablar con él.' (without speaking)", promptAr: "أكمل: 'مضى شهر دون أن نتحدث معه':", options: ["sin", "por", "para"], correctIndex: 0, whyEn: "Use 'llevar + duration + sin + infinitive'.", whyAr: "للنفي بعد llevar نستخدم sin + المصدر." },
    ],
  },
  "b1-ave-t3-historias": {
    titleAr: "الجمع بين الأزمنة الثلاثة للماضي (Pluscuamperfecto + Indefinido + Imperfecto)",
    explanationAr: "مثل كاميرا السينما: يرسم Imperfecto الخلفية والوصف المستمر (Llovía = كانت تمطر)؛ ويحكي Indefinido الحدث الرئيسي المفاجئ (Llegué = وصلت)؛ أما Pluscuamperfecto (había + اسم المفعول) فيعود بنا خطوة للوراء لما حدث قبل ذلك أصلاً (el tren ya había salido = كان القطار قد غادر بالفعل).",
    points: [
      { es: "Imperfecto (كان يحدث) · Indefinido (وقع الحدث)", ar: "خلفية القصة مقابل الفعل الحاسم" },
      { es: "había + participio (Pluscuamperfecto)", ar: "ما وقع قبل نقطة الماضي المذكورة" },
    ],
    drills: [
      { promptEn: "Complete flashback: 'Cuando llegué al cine, la película ya ___.'", promptAr: "أكمل الحدث الأسبق في الماضي: 'عندما وصلت، كان الفيلم قد بدأ بالفعل':", options: ["había empezado", "empezaba", "ha empezado"], correctIndex: 0, whyEn: "Action completed prior to another past action uses pluscuamperfecto.", whyAr: "الحدث الأسبق في الماضي يأخذ había + اسم المفعول." },
      { promptEn: "Which tense describes weather and age in the background of a story?", promptAr: "أي زمن نستخدم لوصف الطقس أو العمر كخلفية للقصة؟", options: ["Imperfecto", "Pluscuamperfecto", "Futuro"], correctIndex: 0, whyEn: "Background descriptions take imperfecto.", whyAr: "الخلفية والأوصاف تأخذ Imperfecto." },
    ],
  },
  "b1-ave-t3-futuro-hipotesis": {
    titleAr: "المستقبل البسيط (Futuro simple) للتوقعات والاحتمال في الحاضر",
    explanationAr: "يتكوّن Futuro بإضافة النهايات (-é, -ás, -á, -emos, -éis, -án) مباشرة بعد المصدر (مع جذور شاذة: tendr-, har-, dir-, podr-, sabr-, vendr-, saldr-). والميزة الرائعة أن الإسبانية تستخدم المستقبل أيضاً للتخمين عن الحاضر! مثلاً: ¿Dónde estará Ana? Estará en casa (= لعلها في البيت الآن).",
    points: [
      { es: "hablar + é / ás / á / emos / án", ar: "إضافة النهايات لنهاية المصدر" },
      { es: "¿Qué hora será? Serán las tres", ar: "كم الساعة تقريباً؟ لعلها الثالثة (تخمين حاضر)" },
    ],
    drills: [
      { promptEn: "Future stem of 'tener' & 'hacer':", promptAr: "جذر المستقبل الشاذ لفعلي tener و hacer:", options: ["tendr- / har-", "tener- / hacer-", "ten- / hac-"], correctIndex: 0, whyEn: "tendré, haré are core irregular future stems.", whyAr: "تتحولان إلى tendré و haré." },
      { promptEn: "Someone knocks on the door and you guess 'It's probably Mateo':", promptAr: "أحدهم يطرق الباب وتخمن: 'لا بد أنه ماتيو':", options: ["Será Mateo", "Fue Mateo", "Hubo Mateo"], correctIndex: 0, whyEn: "Present probability is naturally expressed with future simple.", whyAr: "التخمين في اللحظة الحاضرة يُعبَّر عنه بالمستقبل Será." },
    ],
  },
  "b1-ave-t4-salud": {
    titleAr: "المضارع المنصوب (Subjuntivo) في النصيحة والتوصية",
    explanationAr: "يتكوّن المضارع المنصوب بتبديل الحرف المميز من جذر الضمير yo: أفعال -ar تأخذ (-e, -es, -e, -emos, -en مثل tomes) وأفعال -er/-ir تأخذ (-a, -as, -a, -amos, -an مثل bebas / duermas). ويأتي وجوباً بعد النصائح الموجهة لشخص محدد: Te recomiendo que + منصوبة / Es importante que + منصوبة.",
    points: [
      { es: "tomar → tomes · dormir → duermas", ar: "عكس حروف النهاية: -ar تأخذ e، و -er/-ir تأخذ a" },
      { es: "Te aconsejo que descanses", ar: "أنصحك أن تستريح (وجود شخص + que يستدعي المنصوب)" },
    ],
    drills: [
      { promptEn: "Complete advice: 'El médico te recomienda que ___ mucha agua.' (beber)", promptAr: "أكمل النصيحة: 'ينصحك الطبيب أن تشرب ماءً كثيراً':", options: ["bebas", "bebes", "beberás"], correctIndex: 0, whyEn: "te recomienda que + -er verb takes '-a' vowel → bebas.", whyAr: "بعد recomienda que نأخذ المنصوب، وفعل -er يأخذ a: bebas." },
      { promptEn: "Complete: 'Es importante que nosotros ___ temprano.' (llegar)", promptAr: "أكمل: 'من المهم أن نصل مبكراً':", options: ["lleguemos", "llegamos", "lleguamos"], correctIndex: 0, whyEn: "-ar verb in subjunctive with g→gu before e: lleguemos.", whyAr: "فعل -ar يأخذ e فتتحول g إلى gu للحفاظ على النطق: lleguemos." },
    ],
  },
  "b1-ave-t5-vivienda": {
    titleAr: "الفرق بين por (السبب والوسيلة) و para (الهدف والموعد النهائي)",
    explanationAr: "نستخدم para للهدف والغاية (Llamo para pedir cita = أتصل لأطلب موعداً) وللمستفيد وللموعد النهائي (para el viernes). ونستخدم por للسبب والدافع (por un problema = بسبب مشكلة) ولوسيلة التواصل أو التمرير (por teléfono / por correo).",
    points: [
      { es: "para + هدف / موعد نهائي / مستلم", ar: "من أجل / بحلول موعد كذا" },
      { es: "por + سبب / وسيلة اتصال", ar: "بسبب / عبر الهاتف أو البريد" },
    ],
    drills: [
      { promptEn: "Complete: 'Escribo ___ confirmar la reunión ___ correo.'", promptAr: "أكمل: 'أكتب لتأكيد الاجتماع عبر البريد':", options: ["para / por", "por / para", "para / para"], correctIndex: 0, whyEn: "Purpose = para; means = por.", whyAr: "الغاية تأخذ para ووسيلة الإرسال تأخذ por." },
      { promptEn: "Complete deadline: 'El informe debe estar listo ___ el lunes.'", promptAr: "أكمل الموعد النهائي: 'يجب أن يجهز التقرير بحلول يوم الاثنين':", options: ["para", "por", "en"], correctIndex: 0, whyEn: "Deadlines always take 'para'.", whyAr: "الموعد النهائي يأخذ دائماً para." },
    ],
  },
  "b1-ave-t6-viajes-servicios": {
    titleAr: "الروابط الزمنية في المستقبل (cuando / en cuanto + subjuntivo)",
    explanationAr: "قاعدة ذهبية في الإسبانية: إذا أشارت الروابط الزمنية (cuando عندما، en cuanto بمجرد أن، hasta que حتى) إلى حدث مستقبلي لم يقع بعد، يجب استخدام المضارع المنصوب بعدها وليس المستقبل أبداً! مثلاً: Cuando llegue a casa, te llamo (وليس *Cuando llegaré).",
    points: [
      { es: "Cuando llegue (futuro) vs. Cuando llego (hábito)", ar: "المستقبل مع cuando يأخذ منصوبة؛ والعادة المتكررة تأخذ إخباري" },
      { es: "En cuanto + Subjuntivo", ar: "بمجرد أن... (لحدث منتظر في المستقبل)" },
    ],
    drills: [
      { promptEn: "Complete future promise: 'En cuanto ___ el tren, te escribo.' (salir)", promptAr: "أكمل الوعد المستقبلي: 'بمجرد أن ينطلق القطار سأراسلك':", options: ["salga", "saldrá", "sale"], correctIndex: 0, whyEn: "Pending future event after 'en cuanto' uses subjunctive 'salga'.", whyAr: "حدث مستقبلي منتظر بعد en cuanto يستدعي المنصوب salga." },
      { promptEn: "Complete daily habit: 'Siempre que ___ a Madrid, visito el museo.' (ir)", promptAr: "أكمل عادة متكررة: 'كلما سافرت لمدريد أزور المتحف':", options: ["voy", "vaya", "iré"], correctIndex: 0, whyEn: "Repeated habits take indicative 'voy'.", whyAr: "العادة المتكررة تأخذ المضارع الإخباري voy." },
    ],
  },
  "b1-ave-t7-cultura": {
    titleAr: "أسماء الموصول (que, quien, donde)",
    explanationAr: "يربط que بين الأسماء سواء للأشخاص أو الأشياء (la película que vi = الفيلم الذي شاهدته). ونستخدم quien (أو quienes للجمع) للأشخاص تحديداً بعد حروف الجر (el pintor con quien hablé = الرسام الذي تحدثت معه). وللأماكن نستخدم donde.",
    points: [
      { es: "que (أشخاص وأشياء) · donde (أماكن)", ar: "الذي / التي · حيث" },
      { es: "حرف جر + quien / quienes (للأشخاص)", ar: "مع من / لمن (للأشخاص بعد حرف الجر)" },
    ],
    drills: [
      { promptEn: "Complete: 'La escritora con ___ colaboré ganó un premio.'", promptAr: "أكمل: 'الكاتبة التي تعاونت معها فازت بجائزة':", options: ["quien", "donde", "lo que"], correctIndex: 0, whyEn: "Person after preposition 'con' uses 'quien'.", whyAr: "الشخص بعد حرف جر مثل con يأخذ quien." },
      { promptEn: "Complete: 'El barrio ___ crecí es muy tranquilo.'", promptAr: "أكمل: 'الحي الذي نشأت فيه هادئ جداً':", options: ["donde", "quien", "cuyo"], correctIndex: 0, whyEn: "Locations without a preposition use 'donde'.", whyAr: "للمكان نستخدم donde." },
    ],
  },
  "b1-ave-t8-imagen": {
    titleAr: "الإخباري مقابل المنصوب مع الرأي المنفي والمشاعر والشك",
    explanationAr: "الرأي المثبت يأخذ إخباري (Creo que es justo). أما الرأي المنفي فيأخذ منصوبة وجوباً (No creo que sea justo = لا أظن أنه عادل). وكذلك أفعال المشاعر والشك (Me preocupa que... / Dudo que... / Qué pena que...) تأخذ دائماً الصيغة المنصوبة.",
    points: [
      { es: "Creo que es verdad (مثبت = إخباري)", ar: "أعتقد أنه صحيح" },
      { es: "No creo que sea verdad (منفي = منصوب)", ar: "لا أعتقد أنه صحيح" },
      { es: "Me alegra que + Subjuntivo", ar: "يسعدني أن... (المشاعر دائماً منصوب)" },
    ],
    drills: [
      { promptEn: "Complete negated opinion: 'No pienso que esa noticia ___ cierta.'", promptAr: "أكمل الرأي المنفي: 'لا أظن أن هذا الخبر صحيح':", options: ["sea", "es", "será"], correctIndex: 0, whyEn: "Negated opinion verbs trigger subjunctive 'sea'.", whyAr: "نفي الرأي No pienso que يفرض المنصوب sea." },
      { promptEn: "Complete emotion: 'Me encanta que ___ español tan rápido.' (aprender - tú)", promptAr: "أكمل التعبير عن الشعور: 'يسعدني أنك تتعلم الإسبانية بسرعة':", options: ["aprendas", "aprendes", "aprendiste"], correctIndex: 0, whyEn: "Emotion triggers take subjunctive 'aprendas'.", whyAr: "المشاعر تستوجب المنصوب aprendas." },
    ],
  },
  "b1-ave-t8-mensajes": {
    titleAr: "الغاية بين para + المصدر و para que + المنصوب وأداة السبب como",
    explanationAr: "إذا كان الفاعل واحداً في الجزأين استخدم para + المصدر (Llamo para confirmar = أتصل لأؤكد أنا). أما إذا تغيّر الفاعل بين الجزأين فاستخدم para que + المنصوب (Te llamo para que confirmes = أتصل أنا لكي تؤكد أنت). أما como بمعنى 'بما أن' فتأتي في بداية الجملة فقط.",
    points: [
      { es: "نفس الفاعل: para + infinitivo", ar: "أتيت لأتعلم" },
      { es: "فاعلان مختلفان: para que + subjuntivo", ar: "أتيت لكي تساعدني أنت" },
    ],
    drills: [
      { promptEn: "Complete two different subjects: 'Te doy mi teléfono para que me ___.' (llamar - tú)", promptAr: "أكمل بوجود فاعلين مختلفين: 'أعطيك رقمي لكي تتصل بي':", options: ["llames", "llamas", "llamar"], correctIndex: 0, whyEn: "Subject change after 'para que' requires subjunctive 'llames'.", whyAr: "تغيّر الفاعل بعد para que يوجب المنصوب llames." },
      { promptEn: "Where does causal 'como' (since) go?", promptAr: "أين توضع أداة السبب como بمعنى 'بما أن'؟", options: ["Always at the start of the sentence", "Only at the end", "After a noun only"], correctIndex: 0, whyEn: "Causal 'como' always opens the sentence.", whyAr: "تأتي في بداية الجملة دائماً." },
    ],
  },
  "b1-ave-t9-mercado-laboral": {
    titleAr: "الشرط المقيّد بـ siempre que + المنصوب وصيغة الشرط المهذب -ía",
    explanationAr: "لوضع شرط ملزم نقول siempre que + المنصوب أو a condición de que + المنصوب (= بشرط أن: Acepto siempre que me paguen). وللتعبير عن رغبة مهذبة أو استعداد افتراضي نستخدم Condicional simple (-ía): Estaría encantado de colaborar.",
    points: [
      { es: "siempre que + subjuntivo", ar: "بشرط أن... (شرط ملزم)" },
      { es: "Estaría / Podría / Me gustaría", ar: "صيغة التأدب والاحتمال (-ía)" },
    ],
    drills: [
      { promptEn: "Complete requirement: 'Firmo el contrato siempre que ___ el horario.' (respetar)", promptAr: "أكمل الشرط: 'أوقع العقد بشرط أن يحترموا المواعيد':", options: ["respeten", "respetan", "respetarán"], correctIndex: 0, whyEn: "'siempre que' (provided that) governs subjunctive.", whyAr: "تعبير siempre que يأخذ دائماً المنصوب respeten." },
      { promptEn: "Polite conditional of 'estar' (yo):", promptAr: "صيغة التلطف/الشرط من estar مع أنا:", options: ["Estaría", "Estaba", "Estuve"], correctIndex: 0, whyEn: "Conditional uses infinitive + -ía.", whyAr: "تنتهي بـ -ía فتصبح Estaría." },
    ],
  },
  "b1-ave-t10-protocolo": {
    titleAr: "الشرط المهذب وأحكام التقييم (+ المنصوب)",
    explanationAr: "لتخفيف الطلبات استخدم: ¿Le vendría bien...? (هل يناسبكم؟) أو ¿Le importaría...? (هل تمانع؟). أما عبارات التقييم وإبداء الحكم مثل Me parece bien/mal que أو Es lógico que فتتطلب الفعل بعدها في الصيغة المنصوبة: Me parece genial que vengas.",
    points: [
      { es: "Me parece bien/injusto que + Subjuntivo", ar: "يبدو لي جيداً/ظالماً أن..." },
      { es: "¿Le importaría esperar?", ar: "هل تمانع في الانتظار؟" },
    ],
    drills: [
      { promptEn: "Complete value judgment: 'No veo correcto que ___ así.' (hablar)", promptAr: "أكمل حكم القيمة: 'لا أرى أنه من اللائق أن يتحدثوا هكذا':", options: ["hablen", "hablan", "hablarán"], correctIndex: 0, whyEn: "Value judgments trigger subjunctive.", whyAr: "عبارات التقييم تستوجب المنصوب hablen." },
      { promptEn: "Choose polite scheduling question:", promptAr: "اختر السؤال اللبق لتحديد موعد:", options: ["¿Le vendría bien mañana?", "¿Viene mañana sí o no?", "¿Le parece venirías?"], correctIndex: 0, whyEn: "Conditional 'vendría' makes proposals polite.", whyAr: "استخدام vendría يضفي تهذيباً رسمياً." },
    ],
  },
  "b1-ave-t11-medio-ambiente": {
    titleAr: "التعبير عن الاحتمال: الإخباري مقابل المنصوب",
    explanationAr: "تأخذ Puede que و Es probable que دائماً الصيغة المنصوبة (Puede que llueva). أما A lo mejor و Igual فتأخذان الإخباري دائماً (A lo mejor llueve). و Quizá / Tal vez تقبلان المنصوب لدرجة الشك الأكبر أو الإخباري لليقين الأعلى.",
    points: [
      { es: "Puede que / Es probable que + Subjuntivo", ar: "من المحتمل أن... (منصوب دائماً)" },
      { es: "A lo mejor / Igual + Indicativo", ar: "ربما (إخباري دائماً)" },
    ],
    drills: [
      { promptEn: "Choose the mandatory verb after 'A lo mejor':", promptAr: "اختر الفعل الصحيح بعد عبارة A lo mejor:", options: ["viene", "venga", "viniera"], correctIndex: 0, whyEn: "'A lo mejor' NEVER takes subjunctive — always indicative.", whyAr: "تعبير A lo mejor يأخذ الإخباري فقط: viene." },
      { promptEn: "Complete: 'Es probable que mañana ___ más calor.' (hacer)", promptAr: "أكمل: 'من المحتمل أن يكون الجو أحر غداً':", options: ["haga", "hace", "hará"], correctIndex: 0, whyEn: "'Es probable que' always triggers subjunctive 'haga'.", whyAr: "Es probable que تستلزم المنصوب haga." },
    ],
  },
  "b1-ave-t12-idiomas": {
    titleAr: "علامات الدرجة وصيغة المبالغة المطلقة (-ísimo/a)",
    explanationAr: "لتقوية الصفة إلى الدرجة القصوى ('جداً جداً') نحذف الحرف المتحرك الأخير ونضيف -ísimo/-ísima (فمثال fácil←facilísimo). انتبه لتعديل الحروف للمحافظة على النطق: c←qu (rico←riquísimo)، g←gu (largo←larguísimo). كما أن demasiado تعني 'أكثر من اللازم' (غالباً سلبية).",
    points: [
      { es: "fácil → facilísimo · largo → larguísimo", ar: "شديد السهولة · طويل جداً" },
      { es: "bastante (بقدرٍ كافٍ) vs. demasiado (بزيادة سلبية)", ar: "تمييز درجات الكمية والصفة" },
    ],
    drills: [
      { promptEn: "Form the absolute superlative of 'rico' (delicious/rich):", promptAr: "صُغ التشديد المطلق من كلمة rico (لذيذ):", options: ["riquísimo", "ricísimo", "ricuísimo"], correctIndex: 0, whyEn: "c changes to qu before -ísimo to preserve /k/ sound.", whyAr: "تتحول c إلى qu للحفاظ على الصوت فتصبح riquísimo." },
      { promptEn: "Which word implies 'excessively / too much (problem)'?", promptAr: "أي كلمة تعني 'أكثر من اللزوم بشكل مزعج'؟", options: ["demasiado", "bastante", "muy"], correctIndex: 0, whyEn: "demasiado = excessively.", whyAr: "demasiado تشير للزيادة المفرطة." },
    ],
  },
  "b1-ave-t12-objetos-valorar": {
    titleAr: "جملة الموصول مع الشيء المعروف (Indicativo) مقابل المجهول (Subjuntivo)",
    explanationAr: "فرق رائع وعملي: إذا كنت تتكلم عن شيء تعرف وجوده فعلاً استخدم الإخباري (Tengo un piso que tiene jardín = عندي شقة لها حديقة). أما إذا كنت تبحث عن شيء مجهول أو غير موجود ولم تجده بعد فاستخدم المنصوب (Busco un piso que tenga jardín = أبحث عن شقة تكون لها حديقة).",
    points: [
      { es: "Conozco a alguien que habla árabe (معروف)", ar: "أعرف شخصاً يتكلم العربية (إخباري)" },
      { es: "Busco a alguien que hable árabe (مطلوب غير محدد)", ar: "أبحث عن شخص يتكلم العربية (منصوب)" },
    ],
    drills: [
      { promptEn: "Complete job search: 'Necesitamos un guía que ___ tres idiomas.'", promptAr: "أكمل البحث غير المحدد: 'نحتاج مرشداً يتكلم ثلاث لغات':", options: ["hable", "habla", "hablar"], correctIndex: 0, whyEn: "Unspecified sought person takes subjunctive 'hable'.", whyAr: "المطلوب غير المعيّن بعد necesitamos يأخذ المنصوب hable." },
      { promptEn: "Complete specific known person: 'Tenemos un guía que ___ tres idiomas.'", promptAr: "أكمل عن شخص معروف موجود بالفعل: 'لدينا مرشد يتكلم ثلاث لغات':", options: ["habla", "hable", "hablara"], correctIndex: 0, whyEn: "Known existing person takes indicative 'habla'.", whyAr: "بما أنه موجود ومحدّد نستخدم الإخباري habla." },
    ],
  },

  // ================= B2 =================
  "b2-ave-t1-nos-conocemos": {
    titleAr: "وصف الشخصية بدقة وأفعال التشابه والانطباع (parecerse a / resultar)",
    explanationAr: "للتشابه استخدم parecerse a (Se parece a su madre = يشبه أمه)، وللاختلاف التام no tener nada que ver con. كما يميّز الفعل resultar بين المظهر الأولي والحقيقة المكتشفة: Parece serio, pero resulta muy divertido (يبدو جاداً لكنه يطلع مرحاً جداً).",
    points: [
      { es: "parecerse a vs. no tener nada que ver con", ar: "يشبه... مقابل لا علاقة له بـ..." },
      { es: "resultar + صفة", ar: "يتّضح / يظهر بعد التجربة أنه..." },
    ],
    drills: [
      { promptEn: "Complete: 'Tu proyecto no tiene nada que ___ con el mío.'", promptAr: "أكمل التعبير: 'مشروعك لا علاقة له بمشروعي إطلاقاً':", options: ["ver", "mirar", "hacer"], correctIndex: 0, whyEn: "Fixed idiom: no tener nada que ver con.", whyAr: "التعبير الاصطلاحي الثابت هو no tener nada que ver con." },
      { promptEn: "Preposition after 'parecerse' (look like someone):", promptAr: "ما حرف الجر بعد فعل التشابه parecerse؟", options: ["a", "con", "de"], correctIndex: 0, whyEn: "Always say 'parecerse a alguien'.", whyAr: "يأخذ حرف الجر a." },
    ],
  },
  "b2-ave-t2-tiempos-aquellos": {
    titleAr: "الماضي المنصوب (Pretérito imperfecto de subjuntivo)",
    explanationAr: "لتكوين Imperfecto de subjuntivo خذ تصريف 'هم' في الماضي التام (tuvieron, fueron, hablaron)، واحذف -ron، ثم أضف (-ra, -ras, -ra, -ramos, -ran). نستخدمه عندما يكون فعل المشاعر أو الرغبة في الماضي: Me alegró que vinieras (أسعدني أنك أتيت).",
    points: [
      { es: "hablaron → habla- → hablara / -se", ar: "الاشتقاق من صيغة الجمع في الماضي التام" },
      { es: "Quería que me ayudaras", ar: "رغبة في الماضي يتبعها ماضٍ منصوب" },
    ],
    drills: [
      { promptEn: "Form the imperfect subjunctive of 'tener' (él/ella) from 'tuvieron':", promptAr: "اشتق الماضي المنصوب لـ tener من tuvieron:", options: ["tuviera", "tenera", "tenga"], correctIndex: 0, whyEn: "tuvieron minus -ron + -ra = tuviera.", whyAr: "بحذف ron وإضافة ra تصبح tuviera." },
      { promptEn: "Complete: 'Sentí mucho que no ___ venir ayer.' (poder - tú)", promptAr: "أكمل: 'تأسفت كثيراً لأنك لم تستطع المجيء أمس':", options: ["pudieras", "puedas", "podías"], correctIndex: 0, whyEn: "Past emotion 'Sentí' pairs with imperfect subjunctive 'pudieras'.", whyAr: "الشعور في الماضي يستلزم الماضي المنصوب pudieras." },
    ],
  },
  "b2-ave-t3-mirar-delante": {
    titleAr: "أداة التنازل aunque (إخباري vs منصوب) والمستقبل التام (futuro perfecto)",
    explanationAr: "تأخذ aunque الإخباري عندما تتحدث عن حقيقة واقعة ومعروفة للطرفين (Aunque llueve, salgo = رغم أنها تمطر فعلاً، سأخرج). وتأخذ المنصوب للافتراض أو التقليل من عائق لم يقع بعد (Aunque llueva mañana, iré = حتى لو أمطرت غداً). أما futuro perfecto (habré + اسم مفعول) فلإنجاز سيتم قبل موعد مستقبلي.",
    points: [
      { es: "Aunque + indicativo (حقيقة واقعة) vs. subjuntivo (احتمال)", ar: "تمييز الواقع عن الافتراض" },
      { es: "Para junio habré terminado", ar: "المستقبل التام للعمل المنجز قبل موعد" },
    ],
    drills: [
      { promptEn: "Complete known present fact: 'Aunque hoy ___ cansado, voy al gimnasio.'", promptAr: "أكمل عن حقيقة حالية معروفة: 'رغم أنني متعب الآن، سأذهب للنادي':", options: ["estoy", "esté", "estaré"], correctIndex: 0, whyEn: "Known current reality after 'aunque' uses indicative.", whyAr: "الواقع المؤكد الآن يأخذ الإخباري estoy." },
      { promptEn: "Complete future deadline: 'El viernes ya ___ el informe.' (terminar - yo)", promptAr: "أكمل: 'بحلول الجمعة سأكون قد أنهيت التقرير':", options: ["habré terminado", "había terminado", "he terminado"], correctIndex: 0, whyEn: "Future completed deadline takes futuro perfecto.", whyAr: "نستخدم المستقبل التام habré terminado." },
    ],
  },
  "b2-ave-t4-busco-lugar": {
    titleAr: "التغيّر التدريجي (ir + gerundio) والتلازم (a medida que)",
    explanationAr: "لوصف تطور يحدث تدريجياً خطوة بخطوة نستخدم ir + الصيغة المستمرة -ndo (La ciudad va cambiando = المدينة تتغير تدريجياً). ولربط تطورين متوازيين نستخدم a medida que أو conforme (كلما تدرّبت، تحسنت).",
    points: [
      { es: "ir + gerundio (-ando/-iendo)", ar: "التدرج التدريجي في التغيير" },
      { es: "A medida que estudias, mejoras", ar: "كلما درست، تحسنت أكثر" },
    ],
    drills: [
      { promptEn: "Complete gradual change: 'Con el tiempo, el acento ___ mejorando.'", promptAr: "أكمل التعبير عن التحسن التدريجي: 'مع الوقت، تتحسن اللكنة تدريجياً':", options: ["va", "lleva", "acaba de"], correctIndex: 0, whyEn: "'ir + gerund' conveys gradual progression.", whyAr: "فعل ir + gerundio يدل على التدرج." },
      { promptEn: "Connector meaning 'as / proportionally as':", promptAr: "ما الرابط بمعنى 'كلما / بموازاة أن'؟", options: ["a medida que", "a condición de que", "a fin de que"], correctIndex: 0, whyEn: "'a medida que' expresses parallel evolution.", whyAr: "a medida que يربط تطورين متزامنين." },
    ],
  },
  "b2-ave-t5-opinion-debate": {
    titleAr: "أدوات النقاش والحوار الرسمي والإقناع",
    explanationAr: "في النقاش المتقدم نستخدم sin embargo / no obstante (إلا أن / ومع ذلك) للاستدراك، و en cambio / por el contrario للمقابلة بين طرفين، و es decir / o sea للتوضيح وإعادة الصياغة. ولإقناع محاورك استخدم التنازل اللبق: Es cierto que + إخباري، pero...",
    points: [
      { es: "Es cierto que..., sin embargo...", ar: "من الصحيح أن... ومع ذلك..." },
      { es: "en cambio (للمقارنة) · o sea (بمعنى أي)", ar: "تنظيم الحجج بسلاسة" },
    ],
    drills: [
      { promptEn: "Which connector introduces an opposing contrast cleanly?", promptAr: "أي رابط يقدّم استدراكاً مهذباً في النقاش؟", options: ["no obstante / sin embargo", "es decir", "por lo tanto"], correctIndex: 0, whyEn: "sin embargo / no obstante introduce contrast.", whyAr: "تعني ومع ذلك / غير أن." },
      { promptEn: "Mood after 'Es cierto que...' when conceding a fact:", promptAr: "ما صيغة الفعل بعد 'Es cierto que...' لتأكيد حقيقة؟", options: ["Indicativo", "Subjuntivo siempre", "Imperativo"], correctIndex: 0, whyEn: "Affirming truth takes indicative.", whyAr: "تأكيد الحقيقة يأخذ الإخباري." },
    ],
  },
  "b2-ave-t6-intrigado": {
    titleAr: "التخمين والاستنتاج في الحاضر والماضي (deber de vs deber)",
    explanationAr: "للاستنتاج عن الحاضر نستخدم deber de + مصدر (Debe de estar en casa = لا بد أنه في البيت) أو المستقبل (Estará...). للاستنتاج عن الماضي القريب نستخدم futuro compuesto (Habrá salido = لعلّه خرج)، وللماضي البعيد نستخدم الشرط (Sería lunes). تذكر: deber بدون de تعني الإلزام، ومع de تعني الاحتمال.",
    points: [
      { es: "deber + inf. (واجب) vs. deber de + inf. (احتمال)", ar: "فارق دقيق حاسم في المعنى" },
      { es: "Habrá perdido el tren", ar: "لعله فوّت القطار (تخمين ماضٍ)" },
    ],
    drills: [
      { promptEn: "Choose the phrasing meaning probability ('He must be tired'):", promptAr: "اختر الصيغة الدالة على التخمين ('لابد أنه متعب'):", options: ["Debe de estar cansado", "Debe estar cansado por ley", "Deba estar"], correctIndex: 0, whyEn: "'deber de' indicates logical deduction/guess.", whyAr: "إضافة de بعد deber تحول المعنى للتخمين والاحتمال." },
      { promptEn: "Guess what happened this morning: 'No contesta; ___ salido ya.'", promptAr: "خمّن ما حدث: 'لا يرد؛ لعله قد خرج بالفعل':", options: ["habrá", "había", "ha que"], correctIndex: 0, whyEn: "Recent past guess uses futuro compuesto: habrá salido.", whyAr: "التخمين للماضي القريب يأخذ habrá + اسم المفعول." },
    ],
  },
  "b2-ave-t7-recomiendas": {
    titleAr: "طلب الإذن والخدمات بتأدب: ¿Te importaría + inf. / que + imp. subj.?",
    explanationAr: "عندما تطلب من شخص آخر أن يفعل شيئاً ضع المصدر مباشرة: ¿Le importaría cerrar la puerta? (هل تمانع إغلاق الباب؟). وعندما تطلب إذناً لتفعل أنت شيئاً مختلفاً استخدم que + الماضي المنصوب: ¿Te importaría que abriera la ventana?",
    points: [
      { es: "نفس الفاعل: ¿Te importaría + infinitivo?", ar: "هل تمانع أن تفعل...؟" },
      { es: "تغيّر الفاعل: ¿Te importaría que + imp. subj.?", ar: "هل تمانع لو فعلتُ أنا...؟" },
    ],
    drills: [
      { promptEn: "Ask permission to borrow a pen politely:", promptAr: "اطلب الإذن باستعارة قلم بأدب:", options: ["¿Te importaría que usara tu bolígrafo?", "¿Te importaría usar tu bolígrafo?", "¿Te importa uso tu bolígrafo?"], correctIndex: 0, whyEn: "Asking permission for yourself triggers 'que + imperfect subjunctive'.", whyAr: "لأنك تطلب إذناً لنفسك (تغير الفاعل) نستخدم que + الماضي المنصوب." },
      { promptEn: "Ask someone to speak slower:", promptAr: "اطلب من شخص أن يتكلم أبطأ:", options: ["¿Le importaría hablar más despacio?", "¿Le importaría que hablara despacio usted?", "¿Importaría hablando despacio?"], correctIndex: 0, whyEn: "Same subject doing the favor uses infinitive.", whyAr: "الطلب المباشر لنفس الشخص يأخذ المصدر." },
    ],
  },
  "b2-ave-t8-estilo-indirecto": {
    titleAr: "نقل الكلام غير المباشر وتراجع الأزمنة (Estilo indirecto)",
    explanationAr: "عندما يكون فعل القول في الماضي (dijo قال، preguntó سأل)، تتراجع الأزمنة خطوة للخلف: المضارع يصبح Imperfecto؛ والماضي البسيط يصبح Pluscuamperfecto؛ والمستقبل يصبح Condicional (iré ← dijo que iría). وأسئلة نعم/لا تدخل بـ si، بينما الأمر المنقول يصبح pidió que + الماضي المنصوب.",
    points: [
      { es: "«Voy» → Dijo que iba", ar: "المضارع يتراجع إلى الماضي الناقص" },
      { es: "«Ven» → Pidió que viniera", ar: "الأمر المنقول يصبح ماضياً منصوباً" },
    ],
    drills: [
      { promptEn: "Report «Mañana viajaré a Salta» after 'Dijo que...':", promptAr: "انقل جملة 'سأسافر غداً' بعد 'Dijo que...':", options: ["al día siguiente viajaría a Salta", "mañana viajaré a Salta", "ayer viajaba"], correctIndex: 0, whyEn: "Future 'viajaré' shifts to conditional 'viajaría'.", whyAr: "المستقبل يتراجع في الكلام المنقول إلى Condicional." },
      { promptEn: "Report command «Espérame aquí» after 'Me pidió que...':", promptAr: "انقل الأمر 'انتظرني هنا' بعد 'طلب مني أن...':", options: ["lo esperara allí", "lo espero allí", "espéralo aquí"], correctIndex: 0, whyEn: "Reported imperatives use imperfect subjunctive.", whyAr: "الأمر المنقول يتحول لماضٍ منصوب: esperara." },
    ],
  },
  "b2-ave-t9-arte": {
    titleAr: "المبني للمجهول (ser + participio) مقابل المجهول الانعكاسي (pasiva refleja con se)",
    explanationAr: "إذا ذكرت الفاعل باستخدام por نستخدم المبني للمجهول (El cuadro fue pintado por Picasso)، ويتطابق اسم المفعول مع المفعول جنساً وعدداً. وإذا كان الفاعل عاماً أو غير مذكور فالأفصح في الإسبانية استخدام pasiva refleja مع se: Aquí se hablan tres idiomas.",
    points: [
      { es: "Fue escrita por... (مجهول مع ذكر الفاعل)", ar: "التطابق في الجنس والعدد إلزامي" },
      { es: "Se venden libros / Se habla español", ar: "مجهول عام بدون ذكر فاعل (الأكثر شيوعاً)" },
    ],
    drills: [
      { promptEn: "Complete pasiva refleja: 'En esta tienda ___ productos locales.' (vender)", promptAr: "أكمل المجهول العام: 'في هذا المتجر تُباع منتجات محلية':", options: ["se venden", "se vende", "son vendido"], correctIndex: 0, whyEn: "Plural subject 'productos' requires plural verb 'se venden'.", whyAr: "المنتجات جمع لذلك يتفق الفعل معها: se venden." },
      { promptEn: "Complete with named agent: 'La novela fue ___ por Borges.' (escribir)", promptAr: "أكمل: 'كُتبت الرواية (مؤنث) بقلم بورخيس':", options: ["escrita", "escrito", "escribida"], correctIndex: 0, whyEn: "Passive participle agrees with feminine 'la novela'.", whyAr: "يتطابق اسم المفعول مع الرواية المؤنثة: escrita." },
    ],
  },
  "b2-ave-t10-si-hubiera": {
    titleAr: "الشرط المستحيل في الماضي والشرط المختلط (Tercer condicional)",
    explanationAr: "للندم أو تخيّل عكس ما حدث في الماضي نستخدم: Si + pluscuamperfecto de subjuntivo (hubiera/hubiese + اسم المفعول), condicional compuesto (habría + اسم المفعول). وإذا كانت النتيجة ما زالت قائمة حتى اليوم نستخدم condicional simple في الجواب: Si hubiera estudiado más, ahora tendría el título.",
    points: [
      { es: "Si hubiera sabido..., habría venido", ar: "لو كنتُ علمتُ (لم يحدث)، لكنتُ أتيتُ" },
      { es: "De haber + participio = Si hubiera...", ar: "اختصار بلاغي أنيق للجملة الشرطية الثالثة" },
    ],
    drills: [
      { promptEn: "Complete 3rd conditional: 'Si ___ antes, habríamos cogido el vuelo.' (salir)", promptAr: "أكمل الشرط الماضي: 'لو كنا خرجنا أبكر، للحقنا بالرحلة':", options: ["hubiéramos salido", "hemos salido", "saldríamos"], correctIndex: 0, whyEn: "The 'si' clause takes pluscuamperfecto de subjuntivo.", whyAr: "فعل الشرط المستحيل في الماضي يأخذ hubiéramos salido." },
      { promptEn: "Mixed conditional (past cause → today result): 'Si hubiera ahorrado, hoy ___ coche.'", promptAr: "شرط مختلط (سبب ماضٍ ← نتيجة اليوم): 'لو وفّرت المال، لكان معي سيارة اليوم':", options: ["tendría", "habría tenido", "tengo"], correctIndex: 0, whyEn: "Present consequence uses simple conditional 'tendría'.", whyAr: "النتيجة المرتبطة باليوم (hoy) تأخذ tendría." },
    ],
  },
  "b2-ave-t10-documentos": {
    titleAr: "الخطاب الإداري الرسمي وصيغ الطلب والشكاوى",
    explanationAr: "الطلبات والشكاوى الرسمية الإسبانية تتبع بنية صارمة ومهذبة: Expongo (أعرض الوقائع) + Por consiguiente / En consecuencia (وبناءً عليه) + Solicito (ألتمس كذا) + Adjunto (مرفق كذا)، مع تجنب العامية واستخدام ضمائر الاحترام.",
    points: [
      { es: "Expongo que... → Por consiguiente, solicito...", ar: "تسلسل العرض الرسمي والطلب" },
      { es: "Adjunto fotocopia / En virtud de", ar: "إرفاق المستندات الرسمية" },
    ],
    drills: [
      { promptEn: "Which verb introduces the formal request at the end of a petition?", promptAr: "أي فعل يفتتح الطلب النهائي في الخطاب الرسمي؟", options: ["Solicito", "Quiero mucho", "Dame porfa"], correctIndex: 0, whyEn: "'Solicito' is the standard administrative verb.", whyAr: "الفعل الرسمي القياسي هو Solicito." },
      { promptEn: "Formal connector for 'Therefore / Consequently':", promptAr: "الرابط الرسمي بمعنى 'وبناءً عليه':", options: ["Por consiguiente", "O sea", "Total que"], correctIndex: 0, whyEn: "Used in formal written reports and petitions.", whyAr: "تُستخدم في الخطابات القانونية والإدارية." },
    ],
  },
  "b2-ave-t11-gastronomia": {
    titleAr: "الفرق الدقيق بين ser و estar في تقييم الطعام",
    explanationAr: "نستخدم ser لصفة الطعام الدائمة أو طبيعته الغذائية (La fruta es sana = الفاكهة صحية بطبعها، Este plato es típico). ونستخدم estar لتقييم مذاق وطعم هذا الطبق تحديداً الآن (¡Este asado está buenísimo! = هذا الشواء لذيذ جداً اليوم، La sopa está salada/fría).",
    points: [
      { es: "El pescado es sano (طبيعة عامة)", ar: "السمك مفيد للصحة دائماً" },
      { es: "Este pescado está delicioso (مذاق الآن)", ar: "هذا الطبق لذيذ اليوم" },
    ],
    drills: [
      { promptEn: "Praise the meal you are eating right now:", promptAr: "امدح مذاق الوجبة التي تتناولها الآن:", options: ["¡La comida está riquísima!", "¡La comida es riquísima siempre!", "¡La comida tiene rica!"], correctIndex: 0, whyEn: "Evaluating how a dish tastes right now uses 'estar'.", whyAr: "التذوق الآني للطبق يأخذ فعل estar." },
      { promptEn: "Describe an inherent nutritional trait: 'La dieta mediterránea ___ equilibrada.'", promptAr: "صف خاصية غذائية عامة: 'الحمية المتوسطية متوازنة بطبعها':", options: ["es", "está", "tiene"], correctIndex: 0, whyEn: "Inherent property uses 'es'.", whyAr: "الصفة الدائمة تأخذ es." },
    ],
  },
  "b2-ave-t12-hagan-juego": {
    titleAr: "الصياغة غير الشخصية في اللوائح والعقود والإعلانات الوظيفية",
    explanationAr: "تعتمد القوانين وعروض العمل على se غير الشخصية (Se requiere experiencia = يُشترط خبرة)، وتركيب quedar + اسم مفعول للوضع الناتج (Queda prohibido el acceso)، واسم الموصول العام quien / el que للقواعد المنطبقة على الجميع.",
    points: [
      { es: "Se valorará experiencia / Se requiere título", ar: "مطلوب شهادة (إعلانات ولوائح)" },
      { es: "Queda prohibido + infinitivo/sustantivo", ar: "يُحظر قطعياً بموجب النظام" },
    ],
    drills: [
      { promptEn: "Complete formal sign: '___ prohibido el ingreso sin acreditación.'", promptAr: "أكمل اللوحة الرسمية: 'يُحظر الدخول بدون تصريح':", options: ["Queda", "Tiene", "Hacer"], correctIndex: 0, whyEn: "'Quedar prohibido' conveys official binding state.", whyAr: "تستخدم لائحة الحظر عبارة Queda prohibido." },
      { promptEn: "Translate impersonal job requirement: 'Fluency in Spanish is required':", promptAr: "ترجم لصيغة إعلان رسمي: 'يُشترط إتقان الإسبانية':", options: ["Se requiere dominio del español", "Se requieren dominas español", "Requieren a tú español"], correctIndex: 0, whyEn: "Impersonal 'se + singular verb' matches singular 'dominio'.", whyAr: "نستخدم se requiere مع المفرد المذكور." },
    ],
  },
  "b2-ave-negociacion": {
    titleAr: "روابط الشرط الملزمة للمضارع/الماضي المنصوب في التفاوض",
    explanationAr: "في العقود والمفاوضات، الروابط: siempre y cuando و a condición de que (بشرط أن) و a menos que / salvo que (ما لم / إلا إذا) و en caso de que (في حال) تحكم دائماً الصيغة المنصوبة دون استثناء!",
    points: [
      { es: "a menos que / salvo que + subjuntivo", ar: "ما لم / إلا إذا (استثناء يأخذ منصوبة)" },
      { es: "en caso de que + subjuntivo", ar: "في حال حدث..." },
    ],
    drills: [
      { promptEn: "Complete contract clause: 'No habrá recargos a menos que ___ el plazo.' (vencer)", promptAr: "أكمل شرط العقد: 'لن تُفرض رسوم إضافية ما لم تنتهِ المهلة':", options: ["venza", "vence", "vencerá"], correctIndex: 0, whyEn: "'a menos que' ALWAYS governs subjunctive.", whyAr: "الرابط a menos que يستوجب المنصوب venza دائماً." },
      { promptEn: "Complete: 'En caso de que ___ dudas, llámenos.' (haber)", promptAr: "أكمل: 'في حال وجود استفسارات، اتصلوا بنا':", options: ["haya", "hay", "habrá"], correctIndex: 0, whyEn: "Subjunctive of impersonal 'haber' is 'haya'.", whyAr: "صيغة المنصوب من hay هي haya." },
    ],
  },
  "b2-ave-perifrasis": {
    titleAr: "الأفعال المركّبة المعبرة عن أطوار الحدث (Perífrasis aspectuales)",
    explanationAr: "لبداية فعل بإرادة نستخدم ponerse a + مصدر (Me puse a estudiar = شرعتُ في الدراسة). وللانفجار العاطفي المفاجئ echarsé a + مصدر (Se echó a reír = انفجر ضاحكاً). وللتكرار volver a + مصدر. وللتراكم الإحصائي llevar + اسم مفعول متطابق: Llevo leídos tres libros.",
    points: [
      { es: "ponerse a (بدأ) vs. echarse a reír/llorar (فجأة)", ar: "أطوار بداية الفعل" },
      { es: "volver a + inf. (تكرار) · llevar + participio (تراكم)", ar: "أعدتُ فعله · أنجزتُ حتى الآن..." },
    ],
    drills: [
      { promptEn: "Complete cumulative count: 'Ya ___ corregidos diez ensayos.'", promptAr: "أكمل الإنجاز التراكمي: 'أتممتُ تصحيح عشرة مقالات حتى الآن':", options: ["llevo", "vuelvo", "pongo"], correctIndex: 0, whyEn: "'llevar + agreeing participle' tracks completed count.", whyAr: "فعل llevar + اسم مفعول متطابق يعبر عن التراكم." },
      { promptEn: "Say 'I am going to try again':", promptAr: "كيف نقول 'سأحاول مجدداً' بفعل مركب؟", options: ["Voy a volver a intentarlo", "Voy a reintentar de", "Me pongo de intentar"], correctIndex: 0, whyEn: "'volver a + infinitive' means 'to do again'.", whyAr: "نستخدم volver a + المصدر للتكرار." },
    ],
  },

  // ================= C1 =================
  "c1-ave-t1-protagonistas": {
    titleAr: "أثر موضع الصفة قبل الاسم أو بعده على المعنى الأسلوبي",
    explanationAr: "وضع الصفة قبل الاسم يبرز تقييماً ذاتياً أو يغيّر معناها تماماً! مثلاً: un gran hombre (رجل عظيم) مقابل un hombre grande (رجل ضخم الجسم/كبير السن)، و un pobre hombre (مسكين يُرثى له) مقابل un hombre pobre (فقير مادياً)، و un antiguo amigo (صديق قديم من الماضي).",
    points: [
      { es: "un gran amigo (عظيم) vs. una casa grande (ضخم)", ar: "تبدّل المعنى حسب موضع الصفة" },
      { es: "un viejo amigo (صديق عمر) vs. un amigo viejo (مسن)", ar: "المعنى الذاتي مقابل الحرفي" },
    ],
    drills: [
      { promptEn: "Which means 'a poor/unfortunate guy' (emotional sympathy)?", promptAr: "أي عبارة تعني 'رجل مسكين/بائس الحظ' وليس بالضرورة فقيراً بالمال؟", options: ["un pobre hombre", "un hombre pobre", "un hombre pobreza"], correctIndex: 0, whyEn: "Before noun = emotional evaluation; after = literal poverty.", whyAr: "قبل الاسم تعطي معنى عاطفياً (مسكين)." },
      { promptEn: "Which means 'a former professor'?", promptAr: "كيف نقول 'أستاذ سابق' وليس 'أستاذ كبير السن'؟", options: ["un antiguo profesor", "un profesor antiguo", "un viejo profesor"], correctIndex: 0, whyEn: "'antiguo + noun' = former; 'noun + antiguo' = old/ancient.", whyAr: "antiguo قبل الاسم تعني 'سابق'." },
    ],
  },
  "c1-ave-t2-amigos-salud": {
    titleAr: "تغيّر معنى الصفات مع ser و estar وقاعدة antes de que + المنصوب",
    explanationAr: "بعض الصفات ينقلب معناها تماماً بين ser و estar: ser listo (ذكي) مقابل estar listo (مستعد وجاهز)، ser aburrido (مملّ) مقابل estar aburrido (يشعر بالملل)، ser verde (أخضر اللون) مقابل estar verde (غير ناضج أو قليل الخبرة). كما أن antes de que تأخذ المنصوب دائماً حتى في الماضي!",
    points: [
      { es: "ser listo (ذكي) vs. estar listo (جاهز)", ar: "فارق جوهري في الصفات" },
      { es: "antes de que + Subjuntivo (دائماً)", ar: "تأخذ منصوبة في الحاضر والماضي معاً" },
    ],
    drills: [
      { promptEn: "Say 'The movie is boring' vs 'I am bored':", promptAr: "ميّز: 'الفيلم ممل' مقابل 'أنا أشعر بالملل':", options: ["La película es aburrida / Yo estoy aburrido", "La película está aburrida / Yo soy aburrido", "Ambas usan ser"], correctIndex: 0, whyEn: "ser aburrido = boring trait; estar aburrido = feeling bored.", whyAr: "ser للصفة المسببة للملل، و estar للشعور بالملل." },
      { promptEn: "Complete past sentence: 'Salimos antes de que ___ a llover.' (empezar)", promptAr: "أكمل في الماضي: 'خرجنا قبل أن يبدأ المطر':", options: ["empezara", "empezó", "empieza"], correctIndex: 0, whyEn: "'antes de que' in past context requires imperfect subjunctive.", whyAr: "الرابط antes de que يستوجب دائماً صيغة المنصوب، وفي الماضي نأخذ empezara." },
    ],
  },
  "c1-ave-t3-imprevistos": {
    titleAr: "الشرطية للتخمين والتساؤل في الماضي (Condicional de conjetura)",
    explanationAr: "للتساؤل أو الاستنتاج بصوت عالٍ عن موقف في الماضي ('لماذا يا ترى كان يبكي؟' أو 'من عساه لمس هذا؟') تستخدم الإسبانية المتقدمة الشرط البسيط (condicional simple) لحدث كان مستمراً (¿Por qué estaría llorando?) أو الشرط المركب (habría + اسم مفعول) لحدث مكتمل.",
    points: [
      { es: "¿Por qué estaría así ayer?", ar: "تساؤل عن سبب حالة في الماضي" },
      { es: "¿Quién habría dejado la puerta abierta?", ar: "من عساه ترك الباب مفتوحاً؟" },
    ],
    drills: [
      { promptEn: "Conjecture about someone's past mood: 'No sé por qué ___ tan serio esa tarde.'", promptAr: "تساؤل عن حالة سابقة: 'لا أدري لمَ عساه كان جاداً ذلك المساء':", options: ["estaría", "estará", "está"], correctIndex: 0, whyEn: "Simple conditional expresses past probability.", whyAr: "الاحتمال والتساؤل في الماضي يستخدم الشرط البسيط estaría." },
      { promptEn: "When do we use 'habría + participio' for conjecture?", promptAr: "متى نستخدم habría + اسم المفعول للتخمين؟", options: ["For a completed action prior to a past moment", "For a daily future routine", "For an imperative command"], correctIndex: 0, whyEn: "Compound conditional guesses completed past events.", whyAr: "يُستخدم لتخمين حدث مكتمل وقع قبل لحظة ماضية." },
    ],
  },
  "c1-ave-t4-exilio": {
    titleAr: "التمني المستحيل والندم بـ ¡Ojalá! و ¡Quién + المنصوب الماضي!",
    explanationAr: "للتعبير عن أمنية صعبة أو غير متحققة الآن استخدم ¡Ojalá + الماضي المنصوب! أو الصيغة الأدبية ¡Quién + الماضي المنصوب! (¡Quién supiera cantar así! = يا ليتني أجيد الغناء هكذا!). وللندم على الماضي نستخدم ¡Ojalá + pluscuamperfecto de subjuntivo! (¡Ojalá lo hubiera sabido!).",
    points: [
      { es: "¡Ojalá estuvieras aquí! / ¡Quién pudiera!", ar: "تمنّي المستحيل في الحاضر" },
      { es: "¡Ojalá hubiera ido!", ar: "ندم على شيء فات في الماضي" },
    ],
    drills: [
      { promptEn: "Express regret about yesterday: '¡Ojalá te ___ escuchado antes!'", promptAr: "عبّر عن الندم على الماضي: 'يا ليتني استمعت إليك من قبل!':", options: ["hubiera", "haya", "he"], correctIndex: 0, whyEn: "Unreal past wish uses pluscuamperfecto 'hubiera'.", whyAr: "الندم على الماضي يستوجب hubiera + اسم المفعول." },
      { promptEn: "How does '¡Quién tuviera veinte años!' translate?", promptAr: "ما معنى الصيغة التعجبية ¡Quién tuviera veinte años!؟", options: ["If only I were twenty years old!", "Who is twenty years old?", "Nobody was twenty"], correctIndex: 0, whyEn: "Exclamatory '¡Quién + imp. subj.!' = 'If only I could...!'", whyAr: "تعبير بلاغي رفيع للتمني: يا ليتني في العشرين!" },
    ],
  },
  "c1-ave-t5-mundo-laboral": {
    titleAr: "العتاب البنّاء بـ deberías haber وقاعدة الأسماء مثل el acta",
    explanationAr: "انتبه لكلمة el acta (محضر الاجتماع): إنها كلمة مؤنثة لكنها تأخذ el في المفرد فقط لبدئها بـ a مشددة، لذا في الجمع تعود لأصلها المؤنث: las actas aprobadas. وللعتاب المهذب عن أخطاء ماضية نستخدم deberías haber + اسم المفعول أو tendrías que haber...",
    points: [
      { es: "el acta aprobada / las actas aprobadas", ar: "مؤنث يأخذ el بالمفرد فقط" },
      { es: "Deberías haberlo revisado antes", ar: "كان الأجدر بك مراجعته مسبقاً (عتاب مهذب)" },
    ],
    drills: [
      { promptEn: "Select right agreement: 'Falta firmar ___ de la reunión.' (el/la acta)", promptAr: "اختر التوافق الصحيح لكلمة acta (محضر): 'ينقص توقيع المحضر النهائي':", options: ["el acta final", "la acta final", "el acto final"], correctIndex: 0, whyEn: "Stressed initial a- takes 'el', adjective stays 'final' (invariable) / feminine.", whyAr: "تأخذ el في المفرد مع بقائها مؤنثة." },
      { promptEn: "Constructive past reproach (tú):", promptAr: "كيف تصوغ عتاباً لطيفاً عن الماضي: 'كان ينبغي أن تخبرني'؟", options: ["Deberías habérmelo dicho", "Debes decírmelo ayer", "Debías que decirme"], correctIndex: 0, whyEn: "Conditional 'deberías + haber + participle'.", whyAr: "نستخدم deberías + haber + اسم المفعول." },
    ],
  },
  "c1-ave-t6-enseñanza": {
    titleAr: "أفعال التأثير والإلزام والمنع (exigir, impedir, permitir + المنصوب)",
    explanationAr: "أفعال التأثير مثل exigir (يُوجب)، obligar a، permitir (يسمح)، impedir (يمنع) تأخذ الصيغة المنصوبة عند اتباعها بـ que (El curso exige que participes)، أو يمكنها أخذ ضمير المفعول غير المباشر + المصدر مباشرة (Nos permite practicar más = يتيح لنا التدرب أكثر).",
    points: [
      { es: "Nos impide avanzar / Impide que avancemos", ar: "طريقتان: ضمير + مصدر أو que + منصوب" },
    ],
    drills: [
      { promptEn: "Complete with 'que': 'La ley prohíbe que se ___ datos sin permiso.' (compartir)", promptAr: "أكمل بوجود que: 'القانون يمنع مشاركة البيانات بدون إذن':", options: ["compartan", "comparten", "compartir"], correctIndex: 0, whyEn: "'prohibir que' requires subjunctive 'compartan'.", whyAr: "الفعل المانع المتبوع بـ que يوجب المنصوب compartan." },
      { promptEn: "Complete infinitive pattern: 'Este método me permite ___ cada día.'", promptAr: "أكمل بنمط المصدر: 'هذا الأسلوب يتيح لي الممارسة كل يوم':", options: ["practicar", "practique", "que practico"], correctIndex: 0, whyEn: "'me permite + infinitive' needs no 'que'.", whyAr: "بوجود ضمير المفعول me نضع المصدر مباشرة." },
    ],
  },
  "c1-ave-conferencias": {
    titleAr: "روابط تماسك الخطاب المتقدم وتقديم المحاور (C1)",
    explanationAr: "في العروض التقديمية والأوراق العلمية نستخدم مقدمات المحاور مثل en cuanto a / con respecto a / en lo que atañe a (فيما يتعلق بـ)، وأدوات الشرح dicho en otras palabras، وخواتم الاستنتاج مثل en suma / en resumidas cuentas / por ende.",
    points: [
      { es: "En lo que atañe a... · Dicho en otras palabras", ar: "فيما يخص... · وبعبارة أخرى" },
      { es: "En suma / En resumidas cuentas", ar: "خلاصة القول / في المحصلة" },
    ],
    drills: [
      { promptEn: "Which marker closes an academic argument cleanly?", promptAr: "أي عبارة تختتم تلخيصاً أكاديمياً بدقة؟", options: ["En suma / En resumidas cuentas", "Con respecto al inicio", "A propósito de nada"], correctIndex: 0, whyEn: "Used to summarize and conclude points.", whyAr: "تُستعمل لتلخيص الخلاصة النهائية." },
      { promptEn: "Formal connector meaning 'regarding / concerning':", promptAr: "التعبير الرسمي بمعنى 'فيما يتعلق بـ':", options: ["En lo que atañe a", "Por fin de que", "Así que ya"], correctIndex: 0, whyEn: "'En lo que atañe a' is high-register C1 topic framing.", whyAr: "أسلوب رفيع لتقديم محور جديد." },
    ],
  },
  "c1-ave-t7-consumo": {
    titleAr: "التحويل إلى المصادر والأسماء المجردة (Nominalización) في الكتابة التحليلية",
    explanationAr: "أسلوب C1 يضغط الجمل الفعلية إلى أسماء مجردة (-ción, -miento, -dad) لإعطاء المقال قوة وإيجازاً: فبدلاً من Cuando las marcas exageran (عندما تبالغ الشركات) نقول La exageración de las marcas (مبالغة الشركات).",
    points: [
      { es: "exagerar → la exageración · crecer → el crecimiento", ar: "تحويل الأفعال لأسماء مصدرية مكثّفة" },
      { es: "desconfiar → la desconfianza", ar: "صياغة الجمل التحليلية الرصينة" },
    ],
    drills: [
      { promptEn: "Nominalize the verb 'aumentar' cleanly:", promptAr: "حوّل الفعل aumentar (يزداد) إلى اسم مصدري:", options: ["el aumento", "el aumentamiento", "el aumentez"], correctIndex: 0, whyEn: "Standard nominal noun is 'el aumento'.", whyAr: "الاسم الصحيح من aumentar هو el aumento." },
      { promptEn: "Why do C1 essays favor nominalization?", promptAr: "ما فائدة التحويل إلى الأسماء المجردة في المقالات التحليلية؟", options: ["It makes prose concise, objective and academic", "It removes all punctuation", "It avoids using definite articles"], correctIndex: 0, whyEn: "Condenses clauses into crisp conceptual nouns.", whyAr: "تضفي إيجازاً وموضوعية علمية." },
    ],
  },
  "c1-ave-t8-viajeros": {
    titleAr: "اسم الموصول للملكية cuyo/a/os/as وضمائر الوصل الرسمية",
    explanationAr: "ضمائر cuyo / cuya / cuyos / cuyas (الذي... له) لا تتبع المالك، بل تتطابق مع الاسم الذي يأتي بعدها مباشرة! مثلاً: Una ciudad cuyas calles son blancas (عروس بحر شوارعها بيضاء: ciudad مفرد لكن calles جمع مؤنث ← cuyas). وبعد حروف الجر المركبة نستخدم el cual / la cual.",
    points: [
      { es: "el autor cuya obra... / un libro cuyas páginas...", ar: "يتطابق مع المملوك الذي يليه مباشرة!" },
      { es: "a través de la cual · por donde", ar: "من خلالها · عبر الطريق الذي" },
    ],
    drills: [
      { promptEn: "Complete agreement: 'Visité un pueblo ___ tradiciones me fascinaron.'", promptAr: "أكمل التطابق: 'زرتُ قريةً أذهلتني تقاليدها (جمع مؤنث)':", options: ["cuyas", "cuyo", "cuyos"], correctIndex: 0, whyEn: "'cuyas' matches plural feminine 'tradiciones', not singular 'pueblo'.", whyAr: "يتطابق مع tradiciones (جمع مؤنث) فتصبح cuyas." },
      { promptEn: "Select the relative form for a route/path ('street along which'):", promptAr: "اختر أداة الوصل الدالة على المسار/الطريق الذي مررنا به:", options: ["por donde", "por cuyo", "donde que"], correctIndex: 0, whyEn: "'por donde' indicates passage or route.", whyAr: "تستخدم por donde للمسارات والطرق." },
    ],
  },
  "c1-ave-t9-hispanoamerica": {
    titleAr: "الروابط السببية والغائية والتنازلية الدقيقة (dado que, a fin de que, aun cuando)",
    explanationAr: "الروابط السببية الواضحة مثل dado que و puesto que (نظراً لأن) تأخذ الإخباري دائماً. أما الروابط الغائية الرسمية مثل a fin de que و con objeto de que (بهدف أن) فتأخذ المنصوب دائماً. ورابط التنازل aun cuando يماثل aunque في أخذ الإخباري للحقيقة والمنصوب للافتراض.",
    points: [
      { es: "Dado que / Puesto que + Indicativo", ar: "نظراً لـ / بما أن (سبب معروف = إخباري)" },
      { es: "A fin de que + Subjuntivo", ar: "بغية أن / لكي (غرض رسمي = منصوب)" },
    ],
    drills: [
      { promptEn: "Complete formal purpose: 'Se redactó la guía a fin de que todos la ___.'", promptAr: "أكمل الغاية الرسمية: 'أُعد الدليل بغية أن يفهمه الجميع':", options: ["entiendan", "entienden", "entenderán"], correctIndex: 0, whyEn: "'a fin de que' always takes subjunctive.", whyAr: "a fin de que يأخذ دائماً المنصوب: entiendan." },
      { promptEn: "Mood after 'Dado que ya conocemos los datos,...':", promptAr: "أي صيغة فعل تأتي بعد الرابط السببي Dado que؟", options: ["Indicativo", "Imperativo", "Subjuntivo siempre"], correctIndex: 0, whyEn: "Known causal fact uses indicative.", whyAr: "السبب المؤكد يأخذ الصيغة الإخبارية." },
    ],
  },
  "c1-ave-variedades": {
    titleAr: "اللهجة الأرجنتينية (Voseo) وضمير الجمع ustedes في أمريكا اللاتينية",
    explanationAr: "أكثر من 90% من الناطقين بالإسبانية لا يستخدمون vosotros، بل يستخدمون ustedes للجمع الرسمي والودّي معاً! وفي الأرجنتين وأوروغواي يحل الضمير vos محل tú: يتلاشى تغيير الجذر وتنتقل النبرة للنهاية (vos podés, vos tenés, vos sos)، والأمر المثبت يحذف -d وتُشدّد نهايته (vení, decime).",
    points: [
      { es: "vos podés / tenés / querés / sos", ar: "انتظام أفعال vos في الأرجنتين" },
      { es: "ustedes (الجمع الودي والرسمي في كل أمريكا اللاتينية)", ar: "يحل محل vosotros بالكامل" },
    ],
    drills: [
      { promptEn: "Convert 'Tú vienes y dices' into Argentine voseo:", promptAr: "حوّل 'Tú vienes y dices' إلى الأرجنتينية مع vos:", options: ["Vos venís y decís", "Vos vienes y dices", "Vos venés y dicís"], correctIndex: 0, whyEn: "-ir verbs end in -ís without stem changes.", whyAr: "أفعال -ir تأخذ -ís بلا تغيير في الجذر: venís و decís." },
      { promptEn: "Plural 'you guys' across Latin America (including Argentina):", promptAr: "ضمير المخاطبين الجمع المستخدم في كل أمريكا اللاتينية والأرجنتين:", options: ["ustedes", "vosotros", "vos"], correctIndex: 0, whyEn: "'ustedes' covers all plural 'you' across Latin America.", whyAr: "ustedes للجمع، بينما vos للمفرد فقط." },
    ],
  },
  "c1-ave-t10-futuro-verde": {
    titleAr: "تجريد الأسلوب العلمي والتقارير الموضوعية (Impersonal & Cabe concluir)",
    explanationAr: "تتجنب التقارير العلمية في C1 تكرار 'yo creo' وتلجأ للتجريد والموضوعية عبر se غير الشخصية (Se observa un aumento = يُلاحَظ ارتفاع) وعبارات رصينة مثل Se desprende que (يُستخلص أن) و Cabe concluir que (يجدر بنا أن نستنتج أن).",
    points: [
      { es: "Se desprende que... / Cabe destacar que...", ar: "يُستنتج أن... / تجدر الإشارة إلى أن..." },
    ],
    drills: [
      { promptEn: "Formal academic transition meaning 'It is worth concluding that':", promptAr: "التعبير العلمي الدقيق بمعنى 'تخلص الدراسة / يجدر استنتاج أن':", options: ["Cabe concluir que", "Yo pienso mucho que", "Mira que"], correctIndex: 0, whyEn: "'Cabe + infinitive' (cabe destacar/concluir) is standard C1 academic style.", whyAr: "Cabe concluir تعبير أكاديمي رفيع وموضوعي." },
      { promptEn: "Choose objective phrasing:", promptAr: "اختر الجملة الأكثر موضوعية للتقارير العلمية:", options: ["Los datos evidencian una mejora notable.", "Yo siento que mejoró bastante.", "Me gusta mucho ese dato."], correctIndex: 0, whyEn: "Abstract noun subject achieves objectivity.", whyAr: "الاعتماد على الفاعل المجرد (البيانات) يرفع الموضوعية." },
    ],
  },
  "c1-ave-t11-literatura": {
    titleAr: "الإيجاز الأدبي وبناء الجمل باسم المفعول في الصدارة",
    explanationAr: "في النثر الأدبي الرفيع نختصر الجمل الطويلة ببدء الجملة باسم المفعول المتطابق مع الموصوف: Publicada en 1967, la obra... (= بعد أن نُشر العمل عام 1967...). كما يُكثر الأدب من عبارات مثل velar por (يسهر على حماية) و rendir homenaje a (يكرّم).",
    points: [
      { es: "Escrita en Buenos Aires, la novela...", ar: "مكتوبةً في بوينس آيرس، غيّرت الرواية..." },
    ],
    drills: [
      { promptEn: "Complete fronted participle: '___ en tres idiomas, la carta llegó a tiempo.' (traducir)", promptAr: "أكمل اسم المفعول المتقدم: 'بمجرد ترجمتها (الرسالة المؤنثة)، وصلت في موعدها':", options: ["Traducida", "Traducido", "Traduciendo"], correctIndex: 0, whyEn: "Agrees with feminine 'la carta' → Traducida.", whyAr: "اسم المفعول يطابق la carta المؤنثة فيصبح Traducida." },
      { promptEn: "Preposition in 'rendir homenaje ___ los autores':", promptAr: "ما حرف الجر المستخدم في عبارة التكريم rendir homenaje؟", options: ["a", "por", "en"], correctIndex: 0, whyEn: "Say 'rendir homenaje a alguien'.", whyAr: "تأخذ حرف الجر a." },
    ],
  },
  "c1-ave-t12-humor-dele": {
    titleAr: "التمكّن الاصطلاحي والسخرية والتحكم في السجل اللغوي (Registro)",
    explanationAr: "يتطلب مستوى C1 التمييز الفوري بين التعابير العامية المرحة (tomar el pelo = يمازح/يسخر بلطف، meter la pata = يقع في هفوة، venir como anillo al dedo = جاء في وقته تماماً) وبين البدائل الكتابية الرسمية (subsanar = يصحّح، solicitar = يلتمس).",
    points: [
      { es: "tomar el pelo (عامي: يمازح) · meter la pata (يرتكب زلة)", ar: "التعابير المجازية اليومية" },
      { es: "subsanar un error (رسمي) vs. arreglar", ar: "التحكم في رسمية الأسلوب" },
    ],
    drills: [
      { promptEn: "What does '¡No me tomes el pelo!' mean?", promptAr: "ما معنى التعبير الشائع ¡No me tomes el pelo!؟", options: ["Stop pulling my leg / teasing me!", "Don't cut my hair!", "Pass me the comb!"], correctIndex: 0, whyEn: "'tomar el pelo' means teasing playfully.", whyAr: "تعبير مجازي بمعنى 'لا تمازحني / لا تسخر مني'." },
      { promptEn: "Which verb belongs in a formal legal apology?", promptAr: "أي فعل يناسب خطاباً رسمياً لتصحيح خطأ؟", options: ["subsanar", "meter la pata", "cagarla"], correctIndex: 0, whyEn: "'subsanar' = remedy/rectify formally.", whyAr: "subsanar مصطلح رسمي راقٍ لتدارك الخطأ." },
    ],
  },
  "c1-ave-redaccion-ensayos": {
    titleAr: "توافق الأزمنة في الجملة المنصوبة (Concordancia de tiempos)",
    explanationAr: "قاعدة التوافق الزمني في C1: إذا كان الفعل الرئيسي مضارعاً أو مستقبلاً، يأتي التابع إما مضارعاً منصوباً (للحاضر/المستقبل) أو ماضياً تاماً/ناقصاً منصوباً (للماضي: No creo que viniera ayer). أما إذا كان الرئيسي ماضياً أو شرطياً، فيتوجب في التابع الماضي المنصوب (llegara) أو التام الأسبق (hubiera llegado).",
    points: [
      { es: "Dudaba que viniera / hubiera llegado", ar: "فعل رئيسي ماضٍ يستدعي ماضياً منصوباً" },
      { es: "No creo que venga hoy / viniera ayer", ar: "رئيسي مضارع يتبع زمن الحدث التابع" },
    ],
    drills: [
      { promptEn: "Complete sequence: 'Ojalá ___ podido asistir cuando te llamamos ayer.'", promptAr: "أكمل توافق الزمن: 'ليتك استطعت الحضور عندما اتصلنا بك أمس':", options: ["hubieras", "hayas", "has"], correctIndex: 0, whyEn: "Unfulfilled past event requires pluscuamperfecto subjunctive.", whyAr: "الماضي الفائت غير المتحقق يأخذ hubieras." },
      { promptEn: "Complete: 'Me sorprendió que no ___ la verdad en aquel momento.' (decir - él)", promptAr: "أكمل: 'أدهشني أنه لم يقل الحقيقة في تلك اللحظة':", options: ["dijera", "diga", "dice"], correctIndex: 0, whyEn: "Past main verb 'sorprendió' selects imperfect subjunctive 'dijera'.", whyAr: "الفعل الرئيسي الماضي يفرض الماضي المنصوب dijera." },
    ],
  },

  // ================= C2 =================
  "c2-academic": {
    titleAr: "جمل اسم المفعول المطلقة وأفعال الدقة الأكاديمية (adolecer de / distar de)",
    explanationAr: "في C2 نختصر الجمل الزمنية عبر البناء المطلق لاسم المفعول: Una vez revisada la bibliografía... (= بعد مراجعة المراجع...). وانتبه لفعل الدقة adolecer de فهو لا يُستخدم أبداً للمزايا، بل للعيوب والنقائص فقط (adolece de rigor = يفتقر إلى الدقة). و distar de تعني 'يبعد كل البعد عن'.",
    points: [
      { es: "adolecer de (للعيوب والنواقص حصراً)", ar: "تنبه: خطأ شائع استخدامه للمدح!" },
      { es: "distar mucho de ser cierto", ar: "بعيد تماماً عن الصحة" },
    ],
    drills: [
      { promptEn: "Which sentence uses 'adolecer de' accurately?", promptAr: "أي جملة تستخدم فعل adolecer de بشكل لغوي سليم؟", options: ["El informe adolece de fuentes actualizadas.", "El proyecto adolece de grandes éxitos.", "Adolece mucha belleza."], correctIndex: 0, whyEn: "'adolecer de' exclusively introduces defects or lacks.", whyAr: "هذا الفعل خاص بالنواقص والعيوب فقط." },
      { promptEn: "Complete absolute clause: '___ las pruebas, se archivó el caso.' (analizar)", promptAr: "أكمل التركيب المطلق: 'بمجرد تحليل الأدلة، أُغلق الملف':", options: ["Analizadas", "Analizado", "Analizando"], correctIndex: 0, whyEn: "Agrees with feminine plural 'las pruebas'.", whyAr: "يتطابق اسم المفعول مع الأدلة (جمع مؤنث): Analizadas." },
    ],
  },
  "c2-rhetoric-oratory": {
    titleAr: "جمل التخصيص البلاغية (Oraciones hendidas) وتقديم النفي",
    explanationAr: "لتسليط الضوء البلاغي على عنصر محدد نستخدم ser + العنصر + el que / la que / lo que / donde / quien: مثلاً Es la curiosidad lo que impulsa la ciencia (الفضول تحديداً هو ما يدفع العلم). كما يمنح تقديم ظرف النفي في أول الجملة (Nunca antes habíamos visto...) ثقلاً خطابياً بليغاً.",
    points: [
      { es: "Es precisamente eso lo que importa", ar: "التخصيص البلاغي للتركيز" },
      { es: "Jamás había presenciado algo igual", ar: "التقديم للوزن الخطابي" },
    ],
    drills: [
      { promptEn: "Match the cleft pronoun: 'Fue en Córdoba ___ empezó todo.'", promptAr: "أكمل ضمير التخصيص المناسب للمكان: 'في قرطبة تحديداً بدأ كل شيء':", options: ["donde", "quien", "lo que"], correctIndex: 0, whyEn: "Location focus takes 'donde'.", whyAr: "بما أننا نركّز على مكان نستخدم donde." },
      { promptEn: "Match cleft pronoun for a person: 'Eres tú ___ decide.'", promptAr: "أكمل للتركيز على شخص: 'أنتَ مَن يقرر':", options: ["quien", "lo que", "cuyo"], correctIndex: 0, whyEn: "Person focus uses 'quien / el que'.", whyAr: "للشخص نستخدم quien أو el que." },
    ],
  },
  "c2-philosophy-abstract": {
    titleAr: "المحايد lo + الصفة وتكرار المنصوب للتنازل المطلق",
    explanationAr: "يحوّل الحرف المحايد lo الصفة المذكرة المفردة إلى مفهوم فلسفي مجرد: lo bello (الجمال المجرد)، lo imprescindible (ما لا غنى عنه). وللتنازل المطلق نكرّر نفس الفعل المنصوب حول موصول: pase lo que pase (مهما حدث)، cueste lo que cueste (مهما كلف الأمر)، digan lo que digan.",
    points: [
      { es: "lo justo / lo efímero / lo preocupante", ar: "تصنيع المفاهيم الفلسفية المجردة بـ lo" },
      { es: "pase lo que pase · digan lo que digan", ar: "مهما يكن / ليقولوا ما شاءوا" },
    ],
    drills: [
      { promptEn: "Complete concessive reduplication: 'Seguiremos adelante ___ lo que ___. (costar)'", promptAr: "أكمل التعبير التنازلي المطلق: 'سنواصل مهما كلّف الأمر':", options: ["cueste / cueste", "cuesta / cueste", "costará / costó"], correctIndex: 0, whyEn: "Both occurrences must be subjunctive: cueste lo que cueste.", whyAr: "يتكرر الفعل بصيغة المنصوب في الحالتين." },
      { promptEn: "Abstract noun phrase for 'that which is essential':", promptAr: "كيف نصوغ 'ما هو جوهري/أساسي' بالمحايد lo؟", options: ["lo esencial", "la esencial", "el esenciales"], correctIndex: 0, whyEn: "Neuter 'lo' takes masculine singular adjective.", whyAr: "تأخذ lo الصفة مفردة مذكرة دائماً." },
    ],
  },
  "c2-literature-style": {
    titleAr: "الصفات الشعرية والماضي الأسبق الأدبي (Pretérito anterior)",
    explanationAr: "تقديم الصفة يبرز صفة ملازمة أو شعرية (la blanca nieve = الثلج الناصع البياض). وفي النثر الكلاسيكي والأدبي يرد الزمن النادر Pretérito anterior (hubo + اسم المفعول) للدلالة على حدوث الفعل التالي في نفس اللحظة: Apenas hubo cerrado la puerta, sonó el teléfono.",
    points: [
      { es: "apenas hubo + participio (سرعة التتابع الأدبي)", ar: "ما إن كاد يُغلق الباب حتى..." },
    ],
    drills: [
      { promptEn: "Identify the literary tense in 'Apenas hubo amanecido, partieron':", promptAr: "تعرّف على الزمن الأدبي في 'Apenas hubo amanecido':", options: ["Pretérito anterior (immediate past completion)", "Futuro imperfecto", "Presente histórico"], correctIndex: 0, whyEn: "'hubo + participle' is literary pretérito anterior.", whyAr: "التركيب hubo + اسم المفعول هو الماضي الأسبق الأدبي." },
      { promptEn: "Effect of 'la oscura noche' vs 'la noche oscura':", promptAr: "ما أثر تقديم oscura في 'la oscura noche'؟", options: ["Evokes poetic/inherent mood", "Contrasts one dark night against bright nights", "Makes the noun masculine"], correctIndex: 0, whyEn: "Pre-positioned adjectives evoke poetic inherent qualities.", whyAr: "التقديم يضفي نبرة شعرية تصف جوهراً ملازماً." },
    ],
  },
  "c2-legal-contracts": {
    titleAr: "المستقبل المنصوب الأثري (-re) في النصوص القانونية والأمثال",
    explanationAr: "اندثر المستقبل المنصوب (-re مثل fuere, hubiere, tuviere, incumpliere) من الكلام اليومي منذ قرون، لكنه لا يزال حيّاً في الدساتير والعقود والأمثال الشهيرة مثل: Adonde fueres, haz lo que vieres (حيثما حللت فافعل ما تراه مناسباً). ترجمه ذهنياً كأنه صيغة رسمية لـ si llegara a...",
    points: [
      { es: "quien incumpliere = quien llegue a incumplir", ar: "من يثبت إخلاله (نصوص قانونية ودستورية)" },
    ],
    drills: [
      { promptEn: "In a legal statute, what does 'si hubiere lugar' express?", promptAr: "في نص قانوني، ماذا تعني عبارة si hubiere lugar؟", options: ["Hypothetical formal condition ('should there be grounds')", "A finished event 10 years ago", "An informal wish with friends"], correctIndex: 0, whyEn: "Future subjunctive marks hypothetical statutory triggers.", whyAr: "يعبّر عن شرط قانوني محتمل الوقوع مستقبلاً." },
      { promptEn: "Complete the classic proverb: 'Adonde ___, haz lo que vieres.'", promptAr: "أكمل المثل الإسباني الكلاسيكي:", options: ["fueres", "vas", "irías"], correctIndex: 0, whyEn: "Classic future subjunctive of 'ir' is 'fueres'.", whyAr: "صيغة المثل التاريخي تحفظ fueres." },
    ],
  },
  "c2-translation-interpretation": {
    titleAr: "الأصدقاء الزائفون (False Friends) وجسور اللغة العربية-الإسبانية",
    explanationAr: "احذر الأخطاء الشائعة للمتحدثين بالإنجليزية: actualmente = حالياً (وليس بالفعل: en realidad)؛ sensible = حساس (وليس عاقل: sensato)؛ realizar = يُنجز (وليس يدرك: darse cuenta)؛ asistir = يحضر (وليس يساعد: ayudar). وفي المقابل تمنحك العربية رصيداً ذهبياً من الكلمات المشتركة: ojalá، aceite، azúcar، alcalde، barrio، hasta، alfombra!",
    points: [
      { es: "actualmente (حالياً) · sensible (حساس) · asistir (يحضر)", ar: "فخوخ الترجمة من الإنجليزية" },
      { es: "ojalá · aceite · azúcar · barrio · hasta", ar: "جذور عربية أصيلة في صلب الإسبانية" },
    ],
    drills: [
      { promptEn: "What does 'asistir a una conferencia' mean?", promptAr: "ما المعنى الصحيح لعبارة asistir a una conferencia؟", options: ["To attend a conference", "To assist financially", "To cancel a meeting"], correctIndex: 0, whyEn: "'asistir a' means to attend; 'ayudar' means to assist.", whyAr: "تعني 'يحضر' وليس 'يساعد'." },
      { promptEn: "Which Spanish expression comes directly from Arabic 'إن شاء الله'?", promptAr: "أي كلمة إسبانية أصلها العربي المباشر 'إن شاء الله' (وتتطلب المنصوب)؟", options: ["ojalá", "aunque", "sin embargo"], correctIndex: 0, whyEn: "'ojalá' derives from Arabic 'wa shāʾ Allāh'.", whyAr: "كلمة ojalá منحوتة تاريخياً من العبارة العربية وتأخذ المنصوب." },
    ],
  },
  "c2-colloquial-register": {
    titleAr: "حرف الـ que الشفوي السببي والتنقل بين العامية والفصحى",
    explanationAr: "في الكلام اليومي السريع يربط المتحدثون الجمل بـ que بمعنى 'لأن / انتبه!' مثل: Date prisa, que perdemos el tren (أسرع لأننا سنفوّت القطار!). وعبارة ¡Faltaría más! تعني بكل ترحاب 'بكل سرور، هذا واجبي!' وليس رفضاً أبداً.",
    points: [
      { es: "Vení rápido, que se enfría el mate", ar: "تفسير سريع لـ 'que' بمعنى لأن" },
      { es: "¡Faltaría más! = Con muchísimo gusto", ar: "ترحيب وتكرم لا رفض" },
    ],
    drills: [
      { promptEn: "Someone replies '¡Faltaría más!' when you ask for a favor. What do they mean?", promptAr: "طلبت خدمة فأجابك المضيف '¡Faltaría más!'. ماذا يقصد؟", options: ["Of course, my pleasure!", "No, it's impossible.", "Something is missing from the table."], correctIndex: 0, whyEn: "'¡Faltaría más!' is warm enthusiastic agreement.", whyAr: "تعني بكل تأكيد وسرور!" },
      { promptEn: "What is 'que' doing in 'Abrígate, que hace frío'?", promptAr: "ما وظيفة que في عبارة 'Abrígate, que hace frío'؟", options: ["Explains cause ('because it's cold')", "Introduces a question", "Marks future tense"], correctIndex: 0, whyEn: "Colloquial causal/explanatory 'que'.", whyAr: "que التفسيرية السببية بمعنى 'لأن'." },
    ],
  },
  "c2-regional-cultural-refs": {
    titleAr: "الأمثال الشعبية والإيجاز الحذفي (Elipsis proverbial)",
    explanationAr: "تضغط الأمثال الإسبانية الحكمة بحذف الأفعال والإيقاع المتوازي: En casa de herrero, cuchillo de palo (في بيت الحداد سكين من خشب = باب النجار مخلع!)، و Ojos que no ven, corazón que no siente. وغالباً يكتفي المتحدث بالنصف الأول تاركاً لك إكمال المعنى.",
    points: [
      { es: "En casa de herrero, cuchillo de palo", ar: "يماثل في العربية: باب النجار مخلّع" },
      { es: "Quien mucho abarca, poco aprieta", ar: "من حاول الإمساك بكل شيء لم يضبط شيئاً" },
    ],
    drills: [
      { promptEn: "Complete the proverb: 'Ojos que no ven, corazón que no ___.'", promptAr: "أكمل المثل الشهير: 'عين لا ترى، قلب لا...':", options: ["siente", "mira", "corre"], correctIndex: 0, whyEn: "Classic proverb ends with 'siente'.", whyAr: "التمام هو corazón que no siente." },
      { promptEn: "Arabic equivalent idea of 'En casa de herrero, cuchillo de palo':", promptAr: "ما الفكرة المماثلة في العربية لهذا المثل؟", options: ["باب النجار مخلّع (الأقرب للخدمة يفتقدها)", "في العجلة الندامة", "الصديق وقت الضيق"], correctIndex: 0, whyEn: "Experts often lack their own craft at home.", whyAr: "المثل يطابق 'باب النجار مخلّع' تماماً." },
    ],
  },
  "c2-capstone-mastery": {
    titleAr: "التركيب التكاملي C2: مزج الصيغ والأساليب في جملة متدفقة",
    explanationAr: "قمة الإتقان في C2 لا تعني التعقيد لمجرد الاستعراض، بل اختيار الأداة الدقيقة للمعنى المطلوب في نفس واحد: دمج الشرط المستحيل (si hubiéramos...) مع التنازل المطلق (digan lo que digan) وجمل التخصيص البلاغية والتعابير الاصطلاحية بسلاسة تامة.",
    points: [
      { es: "tender puentes · digan lo que digan", ar: "مد الجسور · مهما قيل" },
    ],
    drills: [
      { promptEn: "Which register blends precision and natural fluency best?", promptAr: "ما علامة الإتقان الحقيقي لمستوى C2؟", options: ["Choosing the exact nuance effortlessly for audience & intent", "Using archaic words in casual coffee shops", "Avoiding subjunctive completely"], correctIndex: 0, whyEn: "True C2 command adapts register precisely.", whyAr: "الإتقان هو ملاءمة الأسلوب الدقيق للسياق." },
      { promptEn: "Meaning of 'tender puentes':", promptAr: "ما معنى التعبير المجازي tender puentes؟", options: ["Build bridges / foster dialogue", "Close down all borders", "Walk across old steel"], correctIndex: 0, whyEn: "Idiom meaning fostering connection/reconciliation.", whyAr: "يعني مدّ جسور التفاهم والتواصل." },
    ],
  },
  "c2-jurisprudence": {
    titleAr: "الأسلوب القانوني الرفيع: نبذ حال التتابع والبناء المطلق",
    explanationAr: "يرفض الأسلوب القانوني العالي استخدام صيغة الحال (-ndo) للتعبير عن نتيجة متأخرة زمنياً، ويستبدلها بجمل اسم المفعول المطلقة: efectuada la ponderación (بعد إجراء الموازنة)، و vistas las actuaciones (بعد الاطلاع على المحاضر).",
    points: [
      { es: "Vistas las actuaciones · Efectuada la consulta", ar: "بعد الاطلاع على... · متى أُجريَت الاستشارة" },
    ],
    drills: [
      { promptEn: "Replace abusive gerund of posteriority: 'El juez dictó sentencia, ordenando...' → better legal Spanish:", promptAr: "اختر الصياغة القانونية الأسلم بدلاً من حال التتابع (ordenando):", options: ["El juez dictó sentencia y ordenó...", "El juez dictó sentencia ordenándose...", "Dictando hubo orden"], correctIndex: 0, whyEn: "Avoid using a gerund for an action occurring AFTER the main verb.", whyAr: "الأسلوب السليم يفصل الفعل التالي بالعطف y ordenó." },
      { promptEn: "Agreement in '___ las diligencias, se procedió al fallo.' (practicar)", promptAr: "اختر التطابق الصحيح في البناء القانوني المطلق:", options: ["Practicadas", "Practicado", "Practicando"], correctIndex: 0, whyEn: "Agrees with feminine plural 'las diligencias'.", whyAr: "يتطابق مع las diligencias (جمع مؤنث): Practicadas." },
    ],
  },
  "c2-epistemology": {
    titleAr: "التعابير الأكاديمية الفلسفية: nada obsta para que و distar de",
    explanationAr: "في الفلسفة والبحث المتقدم نستخدم تعابير غير شخصية دقيقة: nada obsta para que + منصوب (لا شيء يحول دون أن)، distar mucho de + مصدر/اسم (يبعد كل البعد عن)، و antojársele a alguien (يخطر بباله/يبدو له).",
    points: [
      { es: "Nada obsta para que se revise la hipótesis", ar: "لا مانع يحول دون مراجعة الفرضية" },
    ],
    drills: [
      { promptEn: "Mood after 'Nada obsta para que...':", promptAr: "ما صيغة الفعل بعد 'Nada obsta para que...'؟", options: ["Subjuntivo", "Imperativo", "Pretérito anterior"], correctIndex: 0, whyEn: "'Nada obsta para que' governs the subjunctive.", whyAr: "العبارة تستدعي الصيغة المنصوبة دائماً." },
      { promptEn: "Meaning of 'Su postura dista de ser neutra':", promptAr: "ما معنى 'Su postura dista de ser neutra'؟", options: ["Their stance is far from being neutral", "Their stance is completely neutral", "They travel far away"], correctIndex: 0, whyEn: "'distar de' expresses conceptual distance / being far from.", whyAr: "موقفه بعيد كل البعد عن الحياد." },
    ],
  },
  "c2-classical-heritage": {
    titleAr: "المستقبل المنصوب الكلاسيكي (-are / -iere) في التراث والقانون",
    explanationAr: "يحافظ التراث الأدبي واليمين الرسمي والنصوص الدستورية على صيغ -are/-iere المشتقة من جذر الجمع الماضي (cantare, hiciere, cometiere) للدلالة على حدث افتراضي مشروط في المستقبل.",
    points: [
      { es: "Quien cometiere delito... (القانون)", ar: "كل من قد يرتكب جرماً..." },
    ],
    drills: [
      { promptEn: "From 'hicieron', what is the classical future subjunctive?", promptAr: "اشتق المستقبل المنصوب التراثي من hicieron:", options: ["hiciere", "hacere", "hizoere"], correctIndex: 0, whyEn: "Drop -ron from 3rd plural preterite + -re.", whyAr: "نحذف ron ونضيف re لتصبح hiciere." },
      { promptEn: "Where does '-are/-iere' mainly appear today?", promptAr: "أين لا يزال هذا الزمن مستخدماً اليوم؟", options: ["Legal codes, solemn oaths & classic proverbs", "Casual text messages", "Café orders in Buenos Aires"], correctIndex: 0, whyEn: "Preserved in statutory and literary heritage.", whyAr: "في القوانين والدساتير والأمثال الكلاسيكية." },
    ],
  },
  "c2-diplomatic-summit": {
    titleAr: "صيغ التفويض الدبلوماسي: أمر الغائب المنصوب في المعاهدات",
    explanationAr: "تُصاغ القرارات والمراسيم الدبلوماسية بصيغة أمر الغائب التقريري مع إلحاق الضمير se بالفعل: Redáctese en esos términos (ليُصغ بهذه الشروط)، Comúníquese y publíquese (يُبلّغ ويُنشر).",
    points: [
      { es: "Redáctese · Cúmplase · Publíquese", ar: "ليُكتب · ليُنفّذ · ليُنشر (صيغة المراسيم)" },
    ],
    drills: [
      { promptEn: "How are solemn closing mandates written in treaties?", promptAr: "كيف تُختم المراسيم والمعاهدات الدبلوماسية؟", options: ["Comuníquese y publíquese", "Comunícate ya", "Se comunican todos"], correctIndex: 0, whyEn: "3rd-person subjunctive + enclitic 'se' forms formal mandates.", whyAr: "بصيغة المنصوب المقرون بـ se." },
      { promptEn: "Why does 'publíquese' carry an accent mark?", promptAr: "لماذا تحمل publíquese علامة نبرة على حرف i؟", options: ["Adding 'se' preserves stress on the verb stem syllable", "All verbs starting with p need accents", "Plural agreement"], correctIndex: 0, whyEn: "Enclitic pronouns keep stress on the stem syllable.", whyAr: "إضافة الضمير se تستوجب وضع علامة النبرة للحفاظ على موضع التشديد." },
    ],
  },
  "c2-poetics-hermeneutics": {
    titleAr: "النتيجة القصوى والبلوغ الأقصى: hasta + المصدر / المنصوب",
    explanationAr: "للتعبير عن بلوغ الأثر ذروته في النثر البليغ نستخدم hasta + المصدر عند وحدة الفاعل (trabaja hasta agotar sus fuerzas)، أو hasta el punto de que + منصوب عند استحضار تقييم افتراضي أو أثر مذهل.",
    points: [
      { es: "hasta + infinitivo (نفس الفاعل)", ar: "حتى يبلغ حد..." },
    ],
    drills: [
      { promptEn: "Same subject extreme consequence: 'Pulió el verso hasta ___ perfecto.'", promptAr: "أكمل مع وحدة الفاعل: 'صقل البيت الشعري حتى جعله مثالياً':", options: ["dejarlo", "deja", "dejará"], correctIndex: 0, whyEn: "Shared subject uses hasta + infinitive.", whyAr: "مع وحدة الفاعل نستخدم المصدر: dejarlo." },
      { promptEn: "Prepositional phrase marking climax threshold:", promptAr: "ما العبارة الدالة على بلوغ الذروة القصوى؟", options: ["hasta el punto de que", "a pesar de todo que", "mientras tanto que"], correctIndex: 0, whyEn: "Marks extreme threshold reached.", whyAr: "hasta el punto de que = إلى درجة أن." },
    ],
  },
  "c2-panhispanic-lexicon": {
    titleAr: "الخلاصة الاستنتاجية البليغة (por ende / en virtud de lo cual)",
    explanationAr: "في خاتمة الأبحاث القانونية والأكاديمية نربط النتائج باستنتاجات رصينة عبر por ende (مرادف رفيع لـ por lo tanto = ومن ثَمّ) أو عبر الموصول النسبي en virtud de lo cual (وبموجب ذلك / وبفضله).",
    points: [
      { es: "por ende = por lo tanto / por consiguiente", ar: "ومن ثَمّ / وبالتالي (أسلوب رصين)" },
      { es: "en virtud de lo cual", ar: "وبمقتضى ذلك" },
    ],
    drills: [
      { promptEn: "What is 'por ende' a formal synonym for?", promptAr: "لأي عبارة يعتبر الرابط por ende مرادفاً رصيناً؟", options: ["por lo tanto / por consiguiente", "sin embargo", "en cambio"], correctIndex: 0, whyEn: "'por ende' introduces a logical deduction/conclusion.", whyAr: "por ende تعني 'وبالتالي / ومن ثَمّ'." },
      { promptEn: "Select the legal-academic bridge meaning 'by virtue of which':", promptAr: "اختر الرابط الأكاديمي بمعنى 'وبموجب ذلك':", options: ["en virtud de lo cual", "en vista que nada", "por cuanto menos"], correctIndex: 0, whyEn: "Exact C2 consecutive/legal relative connector.", whyAr: "الصيغة الدقيقة هي en virtud de lo cual." },
    ],
  },
};

const LEVEL_FALLBACK_AR: Record<string, ArabicGrammarGuide> = {
  A1: {
    titleAr: "أساسيات القواعد في المستوى التمهيدي A1",
    explanationAr: "يركز هذا الدرس على تراكيب التأسيس: تطابق الأفعال مع الضمير، استخدام الأدوات (el/la)، والتمييز بين التراكيب الأساسية للتحية والسؤال اليومي بالإسبانية.",
    points: [
      { es: "el / la · ser vs. estar · hay", ar: "أدوات التعريف والفعل الأساسي" },
    ],
    drills: RAW_GRAMMAR_AR["a1-ave-t1-datos"].drills,
  },
  A2: {
    titleAr: "قواعد المستوى الأساسي A2 (الماضي والمقارنة والضمائر)",
    explanationAr: "يشرح هذا الدرس الفروق بين الأزمنة الماضية والتعبير عن التجارب والمقارنة وضمائر المفعول به المباشر لتوسيع قدرتك على سرد القصص.",
    points: [
      { es: "Pretérito perfecto / Indefinido / Imperfecto", ar: "توزيع أزمنة الماضي حسب السياق" },
    ],
    drills: RAW_GRAMMAR_AR["a2-ave-t3-perfecto-indefinido"].drills,
  },
  B1: {
    titleAr: "قواعد المستوى المتوسط B1 (توظيف الصيغة المنصوبة والروابط)",
    explanationAr: "في B1 تنتقل من الجمل البسيطة إلى التعبير عن الرأي والنصيحة والشك والمستقبل باستخدام المضارع المنصوب (Subjuntivo) والروابط الزمنية.",
    points: [
      { es: "Indicativo vs. Subjuntivo", ar: "تمييز اليقين عن التمني والشك والنصيحة" },
    ],
    drills: RAW_GRAMMAR_AR["b1-ave-t4-salud"].drills,
  },
  B2: {
    titleAr: "قواعد المستوى فوق المتوسط B2 (الشرط والكلام المنقول)",
    explanationAr: "يركز B2 على الكلام غير المباشر، الماضي المنصوب، الشرط الثالث والروابط التفاوضية الدقيقة.",
    points: [
      { es: "Imperfecto de subjuntivo & Estilo indirecto", ar: "التعبير المتقدم عن الفرضيات ونقل الكلام" },
    ],
    drills: RAW_GRAMMAR_AR["b2-ave-t2-tiempos-aquellos"].drills,
  },
  C1: {
    titleAr: "قواعد المستوى المتقدم C1 (التنوّع اللهجي والدقة الأسلوبية)",
    explanationAr: "يتناول مستوى C1 التحكم في السجل الرسمي والأدبي، توافق أزمنة المنصوب، والتنوعات الواقعية مثل Voseo الأرجنتينية.",
    points: [
      { es: "Concordancia & Variedades", ar: "التحكم الكامل بالأسلوب واللهجات" },
    ],
    drills: RAW_GRAMMAR_AR["c1-ave-variedades"].drills,
  },
  C2: {
    titleAr: "قواعد الإتقان C2 (البلاغة والقانون والأسلوب الأدبي)",
    explanationAr: "يغطي C2 التراكيب البلاغية الرفيعة، اسم المفعول المطلق، الصياغات الدبلوماسية والقانونية، والإيجاز التعبيري.",
    points: [
      { es: "Registro jurídico, literario y retórico", ar: "التمييز الأسلوبي الشامل" },
    ],
    drills: RAW_GRAMMAR_AR["c2-capstone-mastery"].drills,
  },
};

export function getArabicGrammarGuide(slug: string, cefr: string): ArabicGrammarGuide {
  return RAW_GRAMMAR_AR[slug] ?? LEVEL_FALLBACK_AR[cefr] ?? LEVEL_FALLBACK_AR.A1;
}
