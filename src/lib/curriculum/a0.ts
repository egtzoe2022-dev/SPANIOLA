import { blank, buildLesson, listen, mcq, order, p, w, type LessonSeed, type UnitSeed } from "./helpers";

export const a0Units: UnitSeed[] = [
  {
    key: "a0-u0",
    levelId: "A0",
    titleEn: "A0.1 · Alphabet, Sounds & Numbers 1–10",
    titleAr: "A0.1 · الحروف والأصوات والأرقام الأساسية",
    descriptionEn: "Start from absolute zero: pure vowels, special letters (H, Ñ, J, LL, C, G, Q) and numbers 1–10.",
    descriptionAr: "ابدأ من الصفر تماماً: الحروف المتحركة الخمسة، أسرار نطق الحروف الخاصة، والأرقام من 1 إلى 10.",
    status: "published",
  },
  {
    key: "a0-u1",
    levelId: "A0",
    titleEn: "A0.2 · Numbers 11–20, Greetings & Pronouns",
    titleAr: "A0.2 · الأرقام 11–20 والتحيات والضمائر",
    descriptionEn: "Count to 20, use magic polite words, greet by time of day and introduce yourself with yo/tú/vos.",
    descriptionAr: "العدّ حتى 20، الكلمات السحرية، تحيات الصباح والمساء، والضمائر الأساسية وجملة «أنا أكون».",
    status: "published",
  },
  {
    key: "a0-u2",
    levelId: "A0",
    titleEn: "A0.3 · Gender, Colors, Family & Days",
    titleAr: "A0.3 · التذكير والتأنيث والألوان والعائلة والأيام",
    descriptionEn: "Master el/la/un/una, basic colors, family words and the 7 days of the week.",
    descriptionAr: "فهم المذكر والمؤنث وأدوات التعريف، الألوان، أفراد العائلة، وأيام الأسبوع السبعة.",
    status: "published",
  },
  {
    key: "a0-u3",
    levelId: "A0",
    titleEn: "A0.4 · First Verbs & Essential Questions",
    titleAr: "A0.4 · أول أفعالك وأدوات الاستفهام الأساسية",
    descriptionEn: "Build real mini-sentences with Tengo (I have), Quiero (I want) and essential question words.",
    descriptionAr: "كوّن جملاً حقيقية بـ Tengo (أملك) و Quiero (أريد) وأهم أدوات الاستفهام للمبتدئين.",
    status: "published",
  },
];

export const a0Lessons: LessonSeed[] = [
  // ==================== UNIT 1 (a0-u0): 4 lessons ====================
  buildLesson({
    slug: "a0-vowels-sounds",
    unitKey: "a0-u0",
    titleEn: "A0.1: The 5 Spanish Vowels (A, E, I, O, U)",
    titleAr: "A0.1: الحروف المتحركة الخمسة وأساس النطق",
    summaryEn: "Master the 5 pure, unchanging Spanish vowel sounds — the secret to reading any word easily.",
    summaryAr: "أتقن الأصوات الخمسة الثابتة في الإسبانية — وهي السر الذي يجعلك تقرأ أي كلمة بسهولة من أول مرة.",
    objectives: [
      "Pronounce A, E, I, O, U clearly and consistently",
      "Read simple beginner words like casa, sol, luna, agua",
      "Hear how Spanish pronunciation stays faithful to spelling",
    ],
    minutes: 8,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "¡Hola! Vamos paso a paso: A, E, I, O, U.", ar: "أهلاً! لنمشِ خطوة بخطوة: A, E, I, O, U.", en: "Hi! Let's go step by step: A, E, I, O, U." },
        { speaker: "Estudiante", es: "A como casa. E como mesa.", ar: "A مثل casa (بيت). E مثل mesa (طاولة).", en: "A like casa. E like mesa." },
        { speaker: "Camila", es: "¡Muy bien! I como sí, O como sol, U como luna.", ar: "ممتاز! I مثل sí (نعم)، O مثل sol (شمس)، U مثل luna (قمر).", en: "Very good! I like sí, O like sol, U like luna." },
      ],
      vocabulary: [
        w("casa", "بيت / منزل", "house", "noun", "Mi casa es pequeña.", "My house is small."),
        w("mesa", "طاولة", "table", "noun", "El libro está en la mesa.", "The book is on the table."),
        w("sol", "شمس", "sun", "noun", "Hoy hace mucho sol.", "Today it is very sunny."),
        w("luna", "قمر", "moon", "noun", "La luna brilla hoy.", "The moon shines today."),
        w("agua", "ماء", "water", "noun", "Quiero agua, por favor.", "I want water, please."),
        w("sí", "نعم", "yes", "adverb", "Sí, entiendo poco a poco.", "Yes, I understand little by little."),
      ],
      phrases: [
        p("Paso a paso", "خطوة بخطوة", "Step by step"),
        p("¡Muy bien!", "ممتاز جداً!", "Very good!"),
        p("A, E, I, O, U", "الحروف المتحركة الخمسة", "The five Spanish vowels"),
      ],
      grammar: {
        title: "Pure Vowels (Vocales puras)",
        explanation: "Unlike English, each Spanish vowel has only ONE sound: A (ah), E (eh), I (ee), O (oh), U (oo). Once you know these 5 sounds, you can read 90% of Spanish words correctly.",
        examples: [
          "ca-sa / me-sa — A = ah, E = eh",
          "sí / sol / lu-na — I = ee, O = oh, U = oo",
        ],
      },
      extra: [
        listen("a0-vow-l1", "Listen and choose the word meaning 'house':", "casa", ["casa", "mesa", "luna", "sol"], "casa", "«casa» means house — both vowels are clear 'a' sounds."),
        mcq("a0-vow-m1", "What does «sol» mean?", ["sun", "moon", "water", "table"], "sun", "«sol» means sun."),
        order("a0-vow-o1", "Put the words in order: 'Step by step'", ["paso", "a", "paso"], "Paso a paso", "«Paso a paso» means step by step."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-special-letters",
    unitKey: "a0-u0",
    titleEn: "A0.2: Special Letters (H, Ñ, J, LL)",
    titleAr: "A0.2: الحروف الخاصة ونطقها السهل (H, Ñ, J, LL)",
    summaryEn: "Learn the 4 key Spanish letter tricks: silent H, nasal Ñ, throat J (like خ), and Argentine LL/Y.",
    summaryAr: "تعرّف على 4 أسرار بسيطة للحروف الإسبانية: حرف H الصامت، وÑ، وJ (مثل حرف الخاء)، وLL في الأرجنتين.",
    objectives: [
      "Remember that H is always silent (hola = ola)",
      "Pronounce Ñ (niño, mañana) and J (jugo = خوغو)",
      "Recognize Argentine LL/Y (yo, lluvia)",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "En español, la H no suena: ¡Hola!", ar: "في الإسبانية، حرف H لا يُنطق: ¡Hola! (أولا)", en: "In Spanish, H is silent: Hola!" },
        { speaker: "Estudiante", es: "¡Hola! ¿Y la letra Ñ?", ar: "أولا! وماذا عن حرف Ñ؟", en: "Hola! And the letter Ñ?" },
        { speaker: "Camila", es: "Suena 'ny' como en mañana y niño. Y la J suena como 'خ' en jugo.", ar: "يُنطق 'ني' كما في mañana و niño. وحرف J يُنطق مثل حرف 'خ' في jugo.", en: "It sounds like 'ny' in mañana and niño. And J sounds like a soft 'kh' in jugo." },
      ],
      vocabulary: [
        w("hola", "أهلاً / مرحباً", "hello", "interjection", "¡Hola! ¿Cómo estás?", "Hello! How are you?"),
        w("mañana", "غداً / الصباح", "tomorrow / morning", "noun", "Hasta mañana.", "See you tomorrow."),
        w("niño", "طفل / ولد", "boy / child", "noun", "El niño lee un libro.", "The boy reads a book."),
        w("jugo", "عصير", "juice", "noun", "Quiero jugo de naranja.", "I want orange juice."),
        w("lluvia", "مطر", "rain", "noun", "Me gusta la lluvia.", "I like the rain."),
        w("yo", "أنا", "I", "pronoun", "Yo aprendo español.", "I learn Spanish."),
      ],
      phrases: [
        p("¡Hola!", "أهلاً! (حرف H صامت)", "Hello! (H is silent)"),
        p("Hasta mañana", "إلى الغد", "See you tomorrow"),
        p("Jugo de naranja", "عصير برتقال", "Orange juice"),
      ],
      grammar: {
        title: "4 Key Consonant Rules",
        explanation: "1) H is always silent (hola → ola). 2) Ñ sounds like 'ny' (canyon). 3) J sounds like Arabic خ (kh). 4) In Argentina, LL and Y sound like 'sh' or soft 'zh' (yo → شو).",
        examples: [
          "hola (silent h) → pronounced 'ola'",
          "mañana / jugo — ñ = ny, j = kh (خ)",
        ],
      },
      extra: [
        mcq("a0-let-m1", "How is the letter H pronounced in «hola»?", ["It is completely silent", "Like English 'ch'", "Like Arabic ح"], "It is completely silent", "Spanish 'h' is always silent."),
        listen("a0-let-l1", "Listen and pick the word meaning 'juice':", "jugo", ["jugo", "hola", "niño", "yo"], "jugo", "«jugo» means juice and starts with the Spanish J (خ) sound."),
        blank("a0-let-b1", "Type the Spanish word for 'hello' (starts with silent h):", "hola", "«hola» means hello.", "Starts with h-o-l..."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-consonants-cgz",
    unitKey: "a0-u0",
    titleEn: "A0.3: Reading C, G, Z & Q with Confidence",
    titleAr: "A0.3: أسرار نطق الحروف C و G و Z و Q",
    summaryEn: "Understand when C and G sound soft (S / Kh) vs hard (K / G), plus silent U in QUE/QUI.",
    summaryAr: "افهم متى يُنطق حرفا C و G ناعمين ومتى يُنطقان مثل K و G، مع قاعدة QUE و QUI البسيطة.",
    objectives: [
      "Read ca/co/cu (k) vs ce/ci (s)",
      "Read ga/go/gu (g) vs ge/gi (kh / خ)",
      "Pronounce qué and quiero cleanly (the u is silent)",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "C con A suena K: café, casa. C con E suena S: cero, cielo.", ar: "C مع A يُنطق K مثل café و casa. ومع E/I يُنطق S مثل cero و cielo.", en: "C with A sounds like K: café, casa. C with E sounds like S: cero, cielo." },
        { speaker: "Estudiante", es: "¿Y la Q en «qué» o «quiero»?", ar: "وماذا عن Q في «qué» أو «quiero»؟", en: "And the Q in «qué» or «quiero»?" },
        { speaker: "Camila", es: "La U es muda: qué suena 'ké' y quiero suena 'kiéro'.", ar: "حرف U صامت هنا: qué تُنطق 'كي' و quiero تُنطق 'كييرو'.", en: "The U is silent: qué sounds like 'keh' and quiero sounds like 'kyero'." },
      ],
      vocabulary: [
        w("café", "قهوة", "coffee", "noun", "Quiero un café.", "I want a coffee."),
        w("cero", "صفر (0)", "zero", "number", "Cero problemas.", "Zero problems."),
        w("cielo", "سماء", "sky", "noun", "El cielo es azul.", "The sky is blue."),
        w("gato", "قط", "cat", "noun", "El gato duerme.", "The cat sleeps."),
        w("gente", "الناس", "people", "noun", "Mucha gente habla español.", "Many people speak Spanish."),
        w("queso", "جبن", "cheese", "noun", "Pan con queso.", "Bread with cheese."),
      ],
      phrases: [
        p("Cero problemas", "صفر مشاكل / لا توجد مشكلة", "Zero problems"),
        p("Pan con queso", "خبز مع جبن", "Bread with cheese"),
        p("¿Qué es esto?", "ما هذا؟", "What is this?"),
      ],
      grammar: {
        title: "Soft vs. Hard C & G + Silent U in QU",
        explanation: "With A, O, U: C = k (café), G = hard g (gato). With E, I: C = s in Latin America (cero), G = خ (gente). In QUE / QUI, the U is silent (queso = keso).",
        examples: [
          "ca, co, cu = k | ce, ci = s",
          "ga, go, gu = g | ge, gi = خ (kh)",
        ],
      },
      extra: [
        mcq("a0-cgz-m1", "In «queso» (cheese), how is 'qu' pronounced?", ["Like K (keso)", "Like KW (kweso)", "Like CH"], "Like K (keso)", "In QUE and QUI, the U is silent so QU sounds like K."),
        listen("a0-cgz-l1", "Listen and choose the word meaning 'cat':", "gato", ["gato", "café", "queso", "cero"], "gato", "«gato» means cat (hard G before A)."),
        blank("a0-cgz-b1", "Type the Spanish word for 'coffee':", "café", "«café» means coffee.", "Starts with c-a-f..."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-numbers-1-10",
    unitKey: "a0-u0",
    titleEn: "A0.4: Numbers 1 to 10",
    titleAr: "A0.4: الأرقام الأساسية من 1 إلى 10",
    summaryEn: "Count from 1 to 10 in Spanish and use numbers in simple everyday phrases.",
    summaryAr: "تعلّم العدّ من 1 إلى 10 بالإسبانية واستخدمها في عبارات يومية سهلة جداً.",
    objectives: [
      "Count cleanly from uno (1) to diez (10)",
      "Ask and answer simple quantities (dos cafés, tres libros)",
      "Recognize spoken numbers 1–10",
    ],
    minutes: 8,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "Contamos juntos: uno, dos, tres, cuatro, cinco.", ar: "لنعدّ معاً: واحد، اثنان، ثلاثة، أربعة، خمسة.", en: "Let's count together: one, two, three, four, five." },
        { speaker: "Estudiante", es: "Uno, dos, tres, cuatro, cinco... ¿y después?", ar: "واحد، اثنان، ثلاثة، أربعة، خمسة... وبعدها؟", en: "One, two, three, four, five... and after?" },
        { speaker: "Camila", es: "Seis, siete, ocho, nueve, diez. ¡Perfecto!", ar: "ستة، سبعة، ثمانية، تسعة، عشرة. ممتاز!", en: "Six, seven, eight, nine, ten. Perfect!" },
      ],
      vocabulary: [
        w("uno", "واحد (1)", "one", "number", "Tengo un libro.", "I have one book."),
        w("dos", "اثنان (2)", "two", "number", "Dos cafés, por favor.", "Two coffees, please."),
        w("tres", "ثلاثة (3)", "three", "number", "Tres días en Madrid.", "Three days in Madrid."),
        w("cuatro", "أربعة (4)", "four", "number", "Cuatro amigos.", "Four friends."),
        w("cinco", "خمسة (5)", "five", "number", "Cinco minutos.", "Five minutes."),
        w("diez", "عشرة (10)", "ten", "number", "Diez puntos.", "Ten points."),
      ],
      phrases: [
        p("Uno, dos, tres", "واحد، اثنان، ثلاثة", "One, two, three"),
        p("Cinco minutos", "خمس دقائق", "Five minutes"),
        p("¡Diez de diez!", "عشرة من عشرة!", "Ten out of ten!"),
      ],
      grammar: {
        title: "Numbers 1–10 (Los números del 1 al 10)",
        explanation: "1 uno, 2 dos, 3 tres, 4 cuatro, 5 cinco, 6 seis, 7 siete, 8 ocho, 9 nueve, 10 diez. Notice that numbers 2–10 never change form.",
        examples: [
          "1–5: uno, dos, tres, cuatro, cinco",
          "6–10: seis, siete, ocho, nueve, diez",
        ],
      },
      extra: [
        mcq("a0-num-m1", "Which number is «cinco»?", ["5", "4", "6", "10"], "5", "«cinco» is 5."),
        listen("a0-num-l1", "Listen and pick the number you hear:", "tres", ["uno", "dos", "tres", "diez"], "tres", "«tres» is 3."),
        order("a0-num-o1", "Order: 1, 2, 3", ["uno", "dos", "tres"], "uno dos tres", "1 = uno, 2 = dos, 3 = tres."),
      ],
    },
  }),

  // ==================== UNIT 2 (a0-u1): 4 lessons ====================
  buildLesson({
    slug: "a0-numbers-11-20",
    unitKey: "a0-u1",
    titleEn: "A0.5: Numbers 11 to 20",
    titleAr: "A0.5: الأرقام من 11 إلى 20",
    summaryEn: "Complete counting up to 20 (once to veinte) for prices, ages and time.",
    summaryAr: "أكمل العدّ حتى 20 (once إلى veinte) لتفهم الأسعار والأعمار والساعات البسيطة.",
    objectives: [
      "Count from once (11) to quince (15)",
      "Recognize dieciséis (16) through veinte (20)",
      "Say simple prices like «quince euros»",
    ],
    minutes: 8,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "Del 11 al 15: once, doce, trece, catorce, quince.", ar: "من 11 إلى 15: once, doce, trece, catorce, quince.", en: "From 11 to 15: eleven, twelve, thirteen, fourteen, fifteen." },
        { speaker: "Estudiante", es: "¿Y del 16 al 20?", ar: "ومن 16 إلى 20؟", en: "And from 16 to 20?" },
        { speaker: "Camila", es: "Dieciséis, diecisiete, dieciocho, diecinueve y veinte.", ar: "16، 17، 18، 19، و20 (veinte).", en: "Sixteen, seventeen, eighteen, nineteen and twenty." },
      ],
      vocabulary: [
        w("once", "أحد عشر (11)", "eleven", "number", "Son las once.", "It is eleven o'clock."),
        w("doce", "اثنا عشر (12)", "twelve", "number", "Doce meses.", "Twelve months."),
        w("quince", "خمسة عشر (15)", "fifteen", "number", "Quince minutos.", "Fifteen minutes."),
        w("dieciséis", "ستة عشر (16)", "sixteen", "number", "Dieciséis páginas.", "Sixteen pages."),
        w("dieciocho", "ثمانية عشر (18)", "eighteen", "number", "Tengo dieciocho años.", "I am eighteen years old."),
        w("veinte", "عشرون (20)", "twenty", "number", "Veinte pesos.", "Twenty pesos."),
      ],
      phrases: [
        p("Quince minutos", "خمس عشرة دقيقة", "Fifteen minutes"),
        p("Veinte euros", "عشرون يورو", "Twenty euros"),
        p("Once, doce, trece", "11، 12، 13", "Eleven, twelve, thirteen"),
      ],
      grammar: {
        title: "Numbers 11–20 Pattern",
        explanation: "11–15 end in -ce (once, doce, trece, catorce, quince). 16–19 literally mean 'ten-and-six' to 'ten-and-nine' (dieci + seis/siete/ocho/nueve), and 20 is veinte.",
        examples: [
          "11–15: once, doce, trece, catorce, quince",
          "16–20: dieciséis, diecisiete, dieciocho, diecinueve, veinte",
        ],
      },
      extra: [
        mcq("a0-n20-m1", "What number is «veinte»?", ["20", "12", "15", "18"], "20", "«veinte» means 20."),
        listen("a0-n20-l1", "Listen and pick the number you hear:", "quince", ["once", "doce", "quince", "veinte"], "quince", "«quince» is 15."),
        blank("a0-n20-b1", "Type the Spanish word for 12:", "doce", "«doce» is 12.", "Starts with d-o-c..."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-magic-words",
    unitKey: "a0-u1",
    titleEn: "A0.6: Magic Polite Words",
    titleAr: "A0.6: الكلمات السحرية (أهلاً، شكراً، من فضلك)",
    summaryEn: "Say hello, goodbye, please, thank you, you're welcome and excuse me with confidence.",
    summaryAr: "تعلم الكلمات الأساسية للتعامل اللطيف: مرحباً، مع السلامة، من فضلك، شكراً، عفواً، وآسف.",
    objectives: [
      "Use gracias, de nada and por favor naturally",
      "Say hola and adiós / chau",
      "Apologize politely with perdón",
    ],
    minutes: 8,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "¡Hola! Un café, por favor.", ar: "مرحباً! قهوة واحدة، من فضلك.", en: "Hello! One coffee, please." },
        { speaker: "Mesero", es: "Aquí tiene. ¡Buen día!", ar: "تفضّل. يوم سعيد!", en: "Here you go. Have a good day!" },
        { speaker: "Camila", es: "¡Muchas gracias! Chau.", ar: "شكراً جزيلاً! إلى اللقاء.", en: "Thank you very much! Bye." },
      ],
      vocabulary: [
        w("gracias", "شكراً", "thank you", "interjection", "Muchas gracias por tu ayuda.", "Thank you very much for your help."),
        w("por favor", "من فضلك", "please", "phrase", "Agua, por favor.", "Water, please."),
        w("de nada", "عفواً / على الرحب", "you're welcome", "phrase", "—Gracias. —De nada.", "—Thanks. —You're welcome."),
        w("perdón", "عفواً / آسف", "excuse me / sorry", "interjection", "Perdón, ¿qué hora es?", "Excuse me, what time is it?"),
        w("adiós", "وداعاً", "goodbye", "interjection", "Adiós, nos vemos.", "Goodbye, see you."),
        w("no", "لا", "no", "adverb", "No, gracias.", "No, thank you."),
      ],
      phrases: [
        p("Muchas gracias", "شكراً جزيلاً", "Thank you very much"),
        p("Por favor", "من فضلك", "Please"),
        p("No, gracias", "لا، شكراً", "No, thank you"),
      ],
      grammar: {
        title: "Everyday Politeness (Cortesía básica)",
        explanation: "Adding «por favor» (please) at the end of a request and «gracias» (thank you) afterward immediately makes your Spanish polite and natural.",
        examples: [
          "Agua, por favor. — Water, please.",
          "—Gracias. —De nada. — Thank you / You're welcome.",
        ],
      },
      extra: [
        mcq("a0-mag-m1", "What is the polite reply to «Gracias»?", ["De nada", "Perdón", "Adiós", "No"], "De nada", "«De nada» means you're welcome."),
        blank("a0-mag-b1", "Complete: «Agua, ___ favor.» (please)", "por", "«por favor» means please.", "3 letters: p-o-r"),
        listen("a0-mag-l1", "Listen and choose the meaning:", "gracias", ["thank you", "goodbye", "please", "sorry"], "thank you", "«gracias» means thank you."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-times-greetings",
    unitKey: "a0-u1",
    titleEn: "A0.7: Morning, Afternoon & Night Greetings",
    titleAr: "A0.7: تحيات الصباح والمساء والوداع",
    summaryEn: "Greet anyone at any time of day: Buenos días, Buenas tardes, Buenas noches & Hasta luego.",
    summaryAr: "ألقِ التحية في كل وقت من اليوم: صباح الخير، مساء الخير، تصبح على خير، وإلى اللقاء.",
    objectives: [
      "Use Buenos días (morning), Buenas tardes (afternoon), Buenas noches (evening/night)",
      "Know when to say Hasta luego vs. Hasta mañana",
      "Ask «¿Cómo estás?» (How are you?) and reply «Bien, gracias»",
    ],
    minutes: 8,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "¡Buenos días! ¿Cómo estás hoy?", ar: "صباح الخير! كيف حالك اليوم؟", en: "Good morning! How are you today?" },
        { speaker: "Estudiante", es: "¡Muy bien, gracias! ¿Y vos?", ar: "بخير جداً، شكراً! وأنتِ؟", en: "Very well, thanks! And you?" },
        { speaker: "Camila", es: "Todo bien. ¡Hasta luego!", ar: "كله تمام. إلى اللقاء لاحقاً!", en: "All good. See you later!" },
      ],
      vocabulary: [
        w("buenos días", "صباح الخير", "good morning", "phrase", "¡Buenos días, profesor!", "Good morning, teacher!"),
        w("buenas tardes", "مساء الخير (بعد الظهر)", "good afternoon", "phrase", "Buenas tardes a todos.", "Good afternoon everyone."),
        w("buenas noches", "مساء الخير / تصبح على خير", "good evening / good night", "phrase", "Buenas noches, hasta mañana.", "Good night, see you tomorrow."),
        w("bien", "بخير / جيد", "well / good", "adverb", "Estoy muy bien.", "I am very well."),
        w("hasta luego", "إلى اللقاء (لاحقاً)", "see you later", "phrase", "Chau, hasta luego.", "Bye, see you later."),
        w("hoy", "اليوم", "today", "adverb", "Hoy empiezo a hablar.", "Today I start speaking."),
      ],
      phrases: [
        p("¿Cómo estás?", "كيف حالك؟", "How are you?"),
        p("Muy bien, gracias", "بخير جداً، شكراً", "Very well, thank you"),
        p("¡Buenas noches!", "تصبح على خير / مساء الخير", "Good evening / Good night!"),
      ],
      grammar: {
        title: "Buenos vs. Buenas",
        explanation: "«día» (day) is masculine, so we say «Buenos días». «tarde» (afternoon) and «noche» (night) are feminine, so we say «Buenas tardes» and «Buenas noches».",
        examples: [
          "Buenos días (masculine plural)",
          "Buenas tardes / Buenas noches (feminine plural)",
        ],
      },
      extra: [
        mcq("a0-grd-m1", "Which greeting do you use in the morning?", ["Buenos días", "Buenas noches", "Buenas tardes", "Hasta luego"], "Buenos días", "«Buenos días» means good morning."),
        listen("a0-grd-l1", "Listen and pick the meaning:", "Buenas noches", ["Good night / evening", "Good morning", "See you later", "How are you?"], "Good night / evening", "«Buenas noches» means good evening / good night."),
        order("a0-grd-o1", "Put in order: 'Very well, thank you'", ["Muy", "bien,", "gracias"], "Muy bien, gracias", "«Muy bien, gracias» = Very well, thank you."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-pronouns-basics",
    unitKey: "a0-u1",
    titleEn: "A0.8: First Pronouns & «Yo soy»",
    titleAr: "A0.8: الضمائر الأساسية وجملة «أنا أكون»",
    summaryEn: "Learn I, you, he, she (yo, tú, vos, él, ella) and introduce yourself in 3 words.",
    summaryAr: "تعلّم الضمائر الأساسية (أنا، أنت، هو، هي) وعرّف بنفسك بجملة قصيرة من 3 كلمات فقط.",
    objectives: [
      "Identify yo (I), tú/vos (you), él (he), ella (she)",
      "Say «Yo soy...» (I am...) with your name",
      "Ask «¿Y tú?» / «¿Y vos?» (And you?)",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "¡Hola! Yo soy Camila. ¿Y vos?", ar: "أهلاً! أنا كاميلا. وأنت؟", en: "Hi! I am Camila. And you?" },
        { speaker: "Estudiante", es: "Yo soy Omar. Él es Mateo.", ar: "أنا عمر. هو ماتيو.", en: "I am Omar. He is Mateo." },
        { speaker: "Camila", es: "¡Mucho gusto, Omar!", ar: "تشرفت بك يا عمر!", en: "Nice to meet you, Omar!" },
      ],
      vocabulary: [
        w("yo", "أنا", "I", "pronoun", "Yo soy estudiante.", "I am a student."),
        w("tú", "أنتَ / أنتِ", "you (informal)", "pronoun", "¿Cómo estás tú?", "How are you?"),
        w("vos", "أنتَ / أنتِ (الأرجنتين)", "you (Argentina)", "pronoun", "¿Cómo te llamás vos?", "What is your name?"),
        w("él", "هو", "he", "pronoun", "Él es mi amigo.", "He is my friend."),
        w("ella", "هي", "she", "pronoun", "Ella es profesora.", "She is a teacher."),
        w("soy", "أنا أكون", "I am", "verb", "Yo soy de Egipto.", "I am from Egypt."),
      ],
      phrases: [
        p("Yo soy...", "أنا...", "I am..."),
        p("¿Y tú? / ¿Y vos?", "وأنت؟", "And you?"),
        p("Mucho gusto", "تشرفت بك", "Nice to meet you"),
      ],
      grammar: {
        title: "Subject Pronouns + «Soy»",
        explanation: "Start with 4 pronouns: yo (I), tú / vos (you), él (he), ella (she). To say your name or role, use «Yo soy + name» (Yo soy Omar).",
        examples: [
          "Yo soy estudiante. — I am a student.",
          "Él es Mateo. Ella es Camila. — He is Mateo. She is Camila.",
        ],
      },
      extra: [
        mcq("a0-pro-m1", "How do you say 'She' in Spanish?", ["ella", "él", "yo", "tú"], "ella", "«ella» means she (and ll sounds like y/sh)."),
        blank("a0-pro-b1", "Complete: «___ soy Camila.» (I am Camila)", "Yo", "«Yo» means I.", "2 letters: Y-o"),
        order("a0-pro-o1", "Build the sentence: 'I am Omar'", ["Yo", "soy", "Omar"], "Yo soy Omar", "«Yo soy Omar» = I am Omar."),
      ],
    },
  }),

  // ==================== UNIT 3 (a0-u2): 4 lessons ====================
  buildLesson({
    slug: "a0-articles-gender",
    unitKey: "a0-u2",
    titleEn: "A0.9: Masculine, Feminine & «El / La / Un / Una»",
    titleAr: "A0.9: المذكر والمؤنث وأدوات التعريف والتنكير",
    summaryEn: "Spot masculine (-o) vs feminine (-a) nouns effortlessly and pair them with el/la and un/una.",
    summaryAr: "ميّز الأسماء المذكرة والمؤنثة بسهولة تامة، واستخدم معها أدوات التعريف (el / la) والتنكير (un / una).",
    objectives: [
      "Tell masculine nouns (-o) from feminine nouns (-a)",
      "Use «el» (the, m.) and «la» (the, f.)",
      "Use «un» (a, m.) and «una» (a, f.)",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "Mira la regla fácil: -O es masculino (el libro), -A es femenino (la mesa).", ar: "انظر للقاعدة السهلة: -O للمذكر (el libro)، و -A للمؤنث (la mesa).", en: "Look at the easy rule: -O is masculine (el libro), -A is feminine (la mesa)." },
        { speaker: "Estudiante", es: "Entonces: un libro y una casa.", ar: "إذن: كتاب (un libro) وبيت (una casa).", en: "So: a book (un libro) and a house (una casa)." },
        { speaker: "Camila", es: "¡Exacto! Ya entiendes el género en español.", ar: "بالضبط! أنت الآن تفهم التذكير والتأنيث في الإسبانية.", en: "Exactly! Now you understand gender in Spanish." },
      ],
      vocabulary: [
        w("el", "الـ (للمفرد المذكر)", "the (masculine)", "article", "El sol brilla.", "The sun shines."),
        w("la", "الـ (للمفرد المؤنث)", "the (feminine)", "article", "La luna es blanca.", "The moon is white."),
        w("un", "أداة نكرة للمذكر", "a / an (masculine)", "article", "Un café, por favor.", "A coffee, please."),
        w("una", "أداة نكرة للمؤنث", "a / an (feminine)", "article", "Una mesa para dos.", "A table for two."),
        w("puerta", "باب", "door", "noun", "La puerta está abierta.", "The door is open."),
        w("teléfono", "هاتف", "phone", "noun", "El teléfono es nuevo.", "The phone is new."),
      ],
      phrases: [
        p("El libro / Un libro", "الكتاب / كتاب", "The book / A book"),
        p("La casa / Una casa", "البيت / بيت", "The house / A house"),
        p("Una mesa para dos", "طاولة لشخصين", "A table for two"),
      ],
      grammar: {
        title: "Noun Gender & Articles",
        explanation: "Like Arabic, every Spanish noun is either masculine or feminine. Most words ending in -o are masculine (el teléfono, un libro), and most ending in -a are feminine (la puerta, una casa).",
        examples: [
          "el / un + masculine (-o): el libro, un teléfono",
          "la / una + feminine (-a): la mesa, una puerta",
        ],
      },
      extra: [
        mcq("a0-gen-m1", "Which article goes with «casa» (house)?", ["la", "el", "un", "los"], "la", "«casa» ends in -a and is feminine, so it takes «la»."),
        blank("a0-gen-b1", "Complete with 'a' (masculine): «___ libro»", "un", "«libro» is masculine, so 'a book' is «un libro».", "2 letters: u-n"),
        listen("a0-gen-l1", "Listen and pick the meaning:", "la puerta", ["the door", "the phone", "the book", "a coffee"], "the door", "«la puerta» means the door."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-colors-everyday",
    unitKey: "a0-u2",
    titleEn: "A0.10: Colors & Everyday Things",
    titleAr: "A0.10: الألوان والأشياء اليومية البسيطة",
    summaryEn: "Name basic colors and 5 everyday objects around you with natural Spanish word order.",
    summaryAr: "تعرّف على الألوان الأساسية و5 أشياء يومية من حولك بترتيب الجملة الصحيح.",
    objectives: [
      "Say 5 basic colors: rojo, azul, verde, blanco, negro",
      "Name everyday items: libro, café, pan, té",
      "Combine noun + color (libro azul, café negro)",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "Mira: un libro azul y un café negro.", ar: "انظر: كتاب أزرق وقهوة سوداء.", en: "Look: a blue book and a black coffee." },
        { speaker: "Estudiante", es: "También hay pan blanco y té verde.", ar: "يوجد أيضاً خبز أبيض وشاي أخضر.", en: "There is also white bread and green tea." },
        { speaker: "Camila", es: "¡Genial! Es muy fácil.", ar: "رائع! الأمر سهل جداً.", en: "Great! It is very easy." },
      ],
      vocabulary: [
        w("rojo", "أحمر", "red", "adjective", "El coche es rojo.", "The car is red."),
        w("azul", "أزرق", "blue", "adjective", "El cielo es azul.", "The sky is blue."),
        w("verde", "أخضر", "green", "adjective", "Me gusta el té verde.", "I like green tea."),
        w("blanco", "أبيض", "white", "adjective", "La casa es blanca.", "The house is white."),
        w("negro", "أسود", "black", "adjective", "Tomo café negro.", "I drink black coffee."),
        w("libro", "كتاب", "book", "noun", "Leo un libro nuevo.", "I read a new book."),
      ],
      phrases: [
        p("Café negro", "قهوة سوداء / سادة", "Black coffee"),
        p("Libro azul", "كتاب أزرق", "Blue book"),
        p("Té verde", "شاي أخضر", "Green tea"),
      ],
      grammar: {
        title: "Noun + Color Order",
        explanation: "In Spanish, just like in Arabic, the color comes AFTER the noun! We say «libro azul» (كتاب أزرق) and «café negro» (قهوة سوداء), not 'azul libro'.",
        examples: [
          "libro azul (noun + color) — blue book (just like كتاب أزرق)",
          "té verde / pan blanco — green tea / white bread",
        ],
      },
      extra: [
        mcq("a0-col-m1", "How do you say 'blue book' in Spanish?", ["libro azul", "azul libro", "libro rojo", "verde libro"], "libro azul", "Just like Arabic (كتاب أزرق), the color goes after the noun."),
        listen("a0-col-l1", "Listen and pick the color:", "verde", ["rojo", "azul", "verde", "negro"], "verde", "«verde» means green."),
        blank("a0-col-b1", "Type the Spanish word for 'book':", "libro", "«libro» means book.", "Starts with l-i-b..."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-family-simple",
    unitKey: "a0-u2",
    titleEn: "A0.11: Close Family & Friends",
    titleAr: "A0.11: العائلة القريبة والأصدقاء",
    summaryEn: "Talk about your mom, dad, brother, sister and best friend using «mi» (my).",
    summaryAr: "تحدّث عن أمك وأبيك وأخيك وأختك وصديقك باستخدام كلمة «mi» (لي / خاصتي).",
    objectives: [
      "Name mamá, papá, hermano, hermana, amigo, amiga",
      "Use «mi» (my) before family words: mi mamá, mi amigo",
      "Say «Él es mi hermano» / «Ella es mi amiga»",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "Ella es mi mamá y él es mi papá.", ar: "هي أمي وهو أبي.", en: "She is my mom and he is my dad." },
        { speaker: "Estudiante", es: "¿Y él es tu hermano?", ar: "وهل هو أخوكِ؟", en: "And is he your brother?" },
        { speaker: "Camila", es: "Sí, él es mi hermano y ella es mi amiga.", ar: "نعم، هو أخي وهي صديقتي.", en: "Yes, he is my brother and she is my friend." },
      ],
      vocabulary: [
        w("mamá", "أمي / ماما", "mom", "noun", "Mi mamá cocina muy bien.", "My mom cooks very well."),
        w("papá", "أبي / بابا", "dad", "noun", "Mi papá trabaja hoy.", "My dad works today."),
        w("hermano", "أخ", "brother", "noun", "Él es mi hermano.", "He is my brother."),
        w("hermana", "أخت", "sister", "noun", "Ella es mi hermana.", "She is my sister."),
        w("amigo", "صديق", "friend (male)", "noun", "Mateo es mi amigo.", "Mateo is my friend."),
        w("mi", "يـ (للملكية المفردة)", "my", "possessive", "Mi casa es tu casa.", "My house is your house."),
      ],
      phrases: [
        p("Mi familia", "عائلتي", "My family"),
        p("Él es mi hermano", "هو أخي", "He is my brother"),
        p("Mi casa es tu casa", "بيتي هو بيتك", "My house is your house"),
      ],
      grammar: {
        title: "Simple Possessive «mi» & -o/-a Pairs",
        explanation: "«mi» means 'my' for both masculine and feminine singular nouns (mi papá, mi mamá). Notice how pairs change only the final letter: hermano (brother) / hermana (sister), amigo (m.) / amiga (f.).",
        examples: [
          "mi hermano / mi hermana — my brother / my sister",
          "mi amigo / mi amiga — my friend (m. / f.)",
        ],
      },
      extra: [
        mcq("a0-fam-m1", "What does «hermana» mean?", ["sister", "brother", "mom", "friend"], "sister", "«hermana» ends in -a and means sister."),
        blank("a0-fam-b1", "Complete: «___ mamá» (my mom)", "Mi", "«Mi» means my.", "2 letters: M-i"),
        order("a0-fam-o1", "Put in order: 'He is my friend'", ["Él", "es", "mi", "amigo"], "Él es mi amigo", "«Él es mi amigo» = He is my friend."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-days-week",
    unitKey: "a0-u2",
    titleEn: "A0.12: Days of the Week",
    titleAr: "A0.12: أيام الأسبوع السبعة",
    summaryEn: "Learn Monday to Sunday in Spanish plus «hoy» (today) and «mañana» (tomorrow).",
    summaryAr: "تعلّم أيام الأسبوع من الإثنين إلى الأحد بالإسبانية مع «اليوم» (hoy) و«غداً» (mañana).",
    objectives: [
      "Name all 7 days: lunes, martes, miércoles, jueves, viernes, sábado, domingo",
      "Say what day it is: «Hoy es lunes»",
      "Remember that days of the week are lowercase in Spanish",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "¿Qué día es hoy? Hoy es lunes.", ar: "ما هو اليوم؟ اليوم هو الإثنين.", en: "What day is today? Today is Monday." },
        { speaker: "Estudiante", es: "Entonces mañana es martes.", ar: "إذن غداً هو الثلاثاء.", en: "Then tomorrow is Tuesday." },
        { speaker: "Camila", es: "¡Sí! Y el sábado y domingo descansamos.", ar: "نعم! ويومي السبت والأحد نرتاح.", en: "Yes! And on Saturday and Sunday we rest." },
      ],
      vocabulary: [
        w("lunes", "الإثنين", "Monday", "noun", "El lunes tengo clase.", "On Monday I have class."),
        w("martes", "الثلاثاء", "Tuesday", "noun", "Hoy es martes.", "Today is Tuesday."),
        w("miércoles", "الأربعاء", "Wednesday", "noun", "Nos vemos el miércoles.", "See you on Wednesday."),
        w("jueves", "الخميس", "Thursday", "noun", "El jueves estudio español.", "On Thursday I study Spanish."),
        w("viernes", "الجمعة", "Friday", "noun", "¡Por fin es viernes!", "Finally it is Friday!"),
        w("domingo", "الأحد", "Sunday", "noun", "El domingo descanso.", "On Sunday I rest."),
      ],
      phrases: [
        p("Hoy es lunes", "اليوم هو الإثنين", "Today is Monday"),
        p("¿Qué día es hoy?", "ما هو اليوم؟", "What day is today?"),
        p("El sábado y el domingo", "يوم السبت والأحد", "On Saturday and Sunday"),
      ],
      grammar: {
        title: "Days of the Week",
        explanation: "All 7 days in Spanish are masculine and written in lowercase: lunes, martes, miércoles, jueves, viernes, sábado, domingo. To say 'on Monday', use «el lunes».",
        examples: [
          "Hoy es viernes. — Today is Friday.",
          "el lunes / el sábado — on Monday / on Saturday",
        ],
      },
      extra: [
        mcq("a0-day-m1", "Which day is «viernes»?", ["Friday", "Monday", "Sunday", "Wednesday"], "Friday", "«viernes» means Friday."),
        listen("a0-day-l1", "Listen and choose the day you hear:", "domingo", ["lunes", "martes", "viernes", "domingo"], "domingo", "«domingo» is Sunday."),
        blank("a0-day-b1", "Complete: «___ es lunes.» (Today is Monday)", "Hoy", "«Hoy» means today.", "3 letters: H-o-y"),
      ],
    },
  }),

  // ==================== UNIT 4 (a0-u3): 3 lessons ====================
  buildLesson({
    slug: "a0-verb-tener",
    unitKey: "a0-u3",
    titleEn: "A0.13: First Action Verb — «Tengo» (I Have)",
    titleAr: "A0.13: أول فعل عملي: «عندي / أملك» (Tengo)",
    summaryEn: "Talk about what you have with «Tengo» (I have) and ask «¿Tienes...?» (Do you have...?).",
    summaryAr: "تحدث عما تملكه باستخدام «Tengo» (عندي / أملك) واسأل غيرك بـ «¿Tienes...?» (هل لديك...؟).",
    objectives: [
      "Use «Tengo...» (I have...) with nouns and numbers",
      "Ask «¿Tienes...?» or «¿Tenés...?» (Do you have...?)",
      "Say «No tengo» (I don't have)",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "Tengo un libro y dos cafés.", ar: "عندي كتاب وقهوتان.", en: "I have a book and two coffees." },
        { speaker: "Estudiante", es: "¿Tienes agua también?", ar: "هل لديكِ ماء أيضاً؟", en: "Do you have water too?" },
        { speaker: "Camila", es: "Sí, tengo agua fría. ¡Toma!", ar: "نعم، عندي ماء بارد. تفضّل!", en: "Yes, I have cold water. Here you go!" },
      ],
      vocabulary: [
        w("tengo", "عندي / أملك", "I have", "verb", "Tengo tiempo hoy.", "I have time today."),
        w("tienes", "عندك / تملك", "you have", "verb", "¿Tienes un bolígrafo?", "Do you have a pen?"),
        w("tiempo", "وقت", "time", "noun", "No tengo tiempo.", "I don't have time."),
        w("dinero", "نقود / مال", "money", "noun", "Tengo dinero en mi bolso.", "I have money in my bag."),
        w("hambre", "جوع", "hunger (to be hungry)", "noun", "Tengo mucha hambre.", "I am very hungry."),
        w("sed", "عطش", "thirst (to be thirsty)", "noun", "Tengo sed, quiero agua.", "I am thirsty, I want water."),
      ],
      phrases: [
        p("Tengo hambre / Tengo sed", "أنا جائع / أنا عطشان", "I am hungry / I am thirsty"),
        p("No tengo tiempo", "ليس لدي وقت", "I don't have time"),
        p("¿Tienes agua?", "هل معك ماء؟", "Do you have water?"),
      ],
      grammar: {
        title: "Using «Tengo» (I have)",
        explanation: "«Tengo» means 'I have'. To make it negative, simply put «no» in front: «No tengo» (I don't have). Bonus: Spanish uses tengo for hunger and thirst (Tengo hambre / Tengo sed).",
        examples: [
          "Tengo un libro. / No tengo tiempo.",
          "Tengo hambre. / Tengo sed.",
        ],
      },
      extra: [
        mcq("a0-ten-m1", "How do you say 'I am thirsty' in Spanish?", ["Tengo sed", "Soy sed", "Quiero sed", "No tengo"], "Tengo sed", "Spanish uses «Tengo sed» (literally 'I have thirst')."),
        blank("a0-ten-b1", "Complete: «___ un libro.» (I have a book)", "Tengo", "«Tengo» means I have.", "Starts with T-e-n..."),
        order("a0-ten-o1", "Put in order: 'I don't have time'", ["No", "tengo", "tiempo"], "No tengo tiempo", "«No tengo tiempo» = I don't have time."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-verb-querer",
    unitKey: "a0-u3",
    titleEn: "A0.14: Saying What You Want — «Quiero»",
    titleAr: "A0.14: التعبير عن الرغبة والطلب «أريد» (Quiero)",
    summaryEn: "Order food, drinks and express goals with «Quiero» (I want) and «Quiero aprender».",
    summaryAr: "اطلب ما تريد بسهولة باستخدام «Quiero» (أريد) مثل «أريد قهوة» أو «أريد أن أتعلم الإسبانية».",
    objectives: [
      "Use «Quiero + noun» (Quiero agua, por favor)",
      "Use «Quiero + verb» (Quiero aprender español)",
      "Make polite negative replies with «No quiero»",
    ],
    minutes: 9,
    published: true,
    content: {
      dialogue: [
        { speaker: "Camila", es: "¿Qué quieres tomar hoy?", ar: "ماذا تريد أن تشرب اليوم؟", en: "What do you want to drink today?" },
        { speaker: "Estudiante", es: "Quiero un café con leche, por favor.", ar: "أريد قهوة بالحليب، من فضلك.", en: "I want a coffee with milk, please." },
        { speaker: "Camila", es: "¡Muy bien! Y yo quiero aprender árabe.", ar: "ممتاز! وأنا أريد أن أتعلم العربية.", en: "Very good! And I want to learn Arabic." },
      ],
      vocabulary: [
        w("quiero", "أريد", "I want", "verb", "Quiero hablar español.", "I want to speak Spanish."),
        w("quieres", "تريد", "you want", "verb", "¿Qué quieres comer?", "What do you want to eat?"),
        w("aprender", "يتعلم", "to learn", "verb", "Quiero aprender mucho.", "I want to learn a lot."),
        w("hablar", "يتكلم / يتحدث", "to speak", "verb", "Quiero hablar contigo.", "I want to speak with you."),
        w("comer", "يأكل", "to eat", "verb", "Quiero comer pan.", "I want to eat bread."),
        w("leche", "حليب", "milk", "noun", "Café con leche.", "Coffee with milk."),
      ],
      phrases: [
        p("Quiero aprender español", "أريد أن أتعلم الإسبانية", "I want to learn Spanish"),
        p("Quiero hablar", "أريد أن أتحدث", "I want to speak"),
        p("Café con leche", "قهوة بالحليب", "Coffee with milk"),
      ],
      grammar: {
        title: "«Quiero» + Noun or Action",
        explanation: "«Quiero» (pronounced kyé-ro) is super useful: add a noun (Quiero agua) OR an infinitive verb (Quiero hablar = I want to speak, Quiero aprender = I want to learn).",
        examples: [
          "Quiero café, por favor. — I want coffee, please.",
          "Quiero aprender español. — I want to learn Spanish.",
        ],
      },
      extra: [
        mcq("a0-que-m1", "What does «Quiero hablar español» mean?", ["I want to speak Spanish", "I have Spanish", "I am Spanish", "I don't want Spanish"], "I want to speak Spanish", "«Quiero» = I want, «hablar» = to speak."),
        listen("a0-que-l1", "Listen and pick the meaning:", "Quiero aprender", ["I want to learn", "I want to eat", "I have water", "Thank you"], "I want to learn", "«Quiero aprender» means I want to learn."),
        order("a0-que-o1", "Build: 'I want to speak Spanish'", ["Quiero", "hablar", "español"], "Quiero hablar español", "«Quiero hablar español»."),
      ],
    },
  }),

  buildLesson({
    slug: "a0-questions-survival",
    unitKey: "a0-u3",
    titleEn: "A0.15: First Question Words & A0 Graduation",
    titleAr: "A0.15: أدوات الاستفهام الأولى والتخرج من التمهيدي",
    summaryEn: "Ask What, Where, How and How much (¿Qué?, ¿Dónde?, ¿Cómo?, ¿Cuánto?) and graduate to A1!",
    summaryAr: "تعلّم أدوات السؤال الأساسية (ما، أين، كيف، كم) لتكون جاهزاً تماماً لدخول المستوى الأول A1.",
    objectives: [
      "Use ¿Qué? (What?), ¿Dónde? (Where?), ¿Cómo? (How?), ¿Cuánto? (How much?)",
      "Ask «¿Dónde está...?» (Where is...?) and «¿Cuánto cuesta?» (How much is it?)",
      "Complete the A0 Preparatory Stage ready for A1",
    ],
    minutes: 10,
    published: true,
    content: {
      dialogue: [
        { speaker: "Estudiante", es: "Perdón, ¿dónde está el metro?", ar: "عفواً، أين محطة المترو؟", en: "Excuse me, where is the metro?" },
        { speaker: "Camila", es: "Está allí. ¿Y cuánto cuesta el boleto?", ar: "إنها هناك. وكم سعر التذكرة؟", en: "It is over there. And how much is the ticket?" },
        { speaker: "Estudiante", es: "¡Cuesta dos euros! Gracias, ya estoy listo para A1.", ar: "سعرها 2 يورو! شكراً، أنا الآن جاهز للمستوى A1.", en: "It costs two euros! Thanks, now I am ready for A1." },
      ],
      vocabulary: [
        w("qué", "ما / ماذا؟", "what?", "pronoun", "¿Qué es esto?", "What is this?"),
        w("dónde", "أين؟", "where?", "adverb", "¿Dónde está el baño?", "Where is the bathroom?"),
        w("cómo", "كيف؟", "how?", "adverb", "¿Cómo se dice?", "How do you say it?"),
        w("cuánto", "كم؟ (للسعر/الكمية)", "how much?", "pronoun", "¿Cuánto cuesta?", "How much does it cost?"),
        w("está", "موجود / يقع", "is (location)", "verb", "El café está aquí.", "The café is here."),
        w("aquí", "هنا", "here", "adverb", "Estoy aquí.", "I am here."),
      ],
      phrases: [
        p("¿Dónde está...?", "أين يقع / أين يوجد...؟", "Where is...?"),
        p("¿Cuánto cuesta?", "كم السعر؟", "How much does it cost?"),
        p("¿Cómo se dice...?", "كيف يُقال...؟", "How do you say...?"),
      ],
      grammar: {
        title: "4 Essential Question Words",
        explanation: "In Spanish, questions always have an opening upside-down question mark (¿) and an accent mark on the question word: ¿Qué? (What?), ¿Dónde? (Where?), ¿Cómo? (How?), ¿Cuánto? (How much?).",
        examples: [
          "¿Dónde está el hotel? — Where is the hotel?",
          "¿Cuánto cuesta el café? — How much is the coffee?",
        ],
      },
      extra: [
        mcq("a0-qst-m1", "Which word means 'Where?'", ["¿Dónde?", "¿Qué?", "¿Cómo?", "¿Cuánto?"], "¿Dónde?", "«¿Dónde?» means Where?"),
        blank("a0-qst-b1", "Complete: «¿___ cuesta?» (How much does it cost?)", "Cuánto", "«¿Cuánto cuesta?» asks the price.", "Starts with C-u-á..."),
        order("a0-qst-o1", "Put in order: 'Where is the café?'", ["¿Dónde", "está", "el", "café?"], "¿Dónde está el café?", "«¿Dónde está el café?» = Where is the café?"),
      ],
    },
  }),
];
