export type TransferPrompt = {
  id: string;
  questionEn: string;
  questionAr: string;
  hintEn: string;
  hintAr: string;
  revealEs: string;
  explanationEn: string;
  explanationAr: string;
};

export type CoffeeBreakSegment = {
  hostNoteEn: string;
  hostNoteAr: string;
  phraseEs: string;
  standardEs: string;
  meaningEn: string;
  meaningAr: string;
};

export type DialogueLine = {
  speaker: "Camila (BA)" | "Mateo (BA)" | "Sofía (BA)" | "Tomás (BA)";
  es: string;
  en: string;
  ar: string;
  slangNoteEn?: string;
  slangNoteAr?: string;
};

export type PimsleurStep = {
  id: string;
  cueEn: string;
  cueAr: string;
  breakdownEs: string[];
  targetEs: string;
  accepted: string[];
  pauseSeconds: number;
};

export type VerificationCheck =
  | {
      id: string;
      mode: "deduce" | "listen" | "nuance";
      titleEn: string;
      titleAr: string;
      audioEs?: string;
      promptEn: string;
      promptAr: string;
      options: [string, string, string];
      correctIndex: 0 | 1 | 2;
      feedbackEn: string;
      feedbackAr: string;
    }
  | {
      id: string;
      mode: "produce";
      titleEn: string;
      titleAr: string;
      promptEn: string;
      promptAr: string;
      hintEs: string;
      targetEs: string;
      accepted: string[];
      feedbackEn: string;
      feedbackAr: string;
    };

export type PodcastEpisode = {
  id: string;
  number: number;
  cefr: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  phaseId: "fase-1" | "fase-2" | "fase-3" | "fase-4";
  durationMinutes: number;
  xpReward: number;
  titleEs: string;
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  transferPrompts: TransferPrompt[];
  coffeeBreak: CoffeeBreakSegment[];
  notesDialogue: DialogueLine[];
  pimsleurDrills: PimsleurStep[];
  comprehensionChecks: VerificationCheck[];
};

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: "ep-01-voseo-cafe",
    number: 1,
    cefr: "A1",
    phaseId: "fase-1",
    durationMinutes: 9,
    xpReward: 80,
    titleEs: "Episodio 1: El Café, el Voseo y el ¡Dale!",
    titleEn: "Episode 1: Porteño Café, Voseo & ¡Dale!",
    titleAr: "الحلقة 1: مقهى بوينس آيرس وصيغة Vos وكلمة Dale",
    summaryEn: "Deduce how Argentine 'vos' avoids stem changes, break down coffee orders, listen to a real Buenos Aires café chat, and drill active recall.",
    summaryAr: "استنتج لماذا أفعال vos لا تغير جذرها، وتدرّب على الطلب في مقهى أرجنتيني مع حوار طبيعي واسترجاع نشط.",
    transferPrompts: [
      {
        id: "t1-stem",
        questionEn: "In Spanish, 'quieres' (you want) breaks the 'e' into 'ie' ONLY because the stress falls on the stem ('QUIE-res'). If Argentina moves the stress to the ending (-ÉS), what happens to the stem?",
        questionAr: "في الإسبانية يتحول أصل الفعل querer إلى quieres لأن النبرة على المقطع الأول. إذا نقلت الأرجنتين النبرة للنهاية (-és)، ماذا يحدث لأصل الفعل برأيك؟",
        hintEn: "Keep the regular 'e' when it is unstressed — stress moves to the final '-és'.",
        hintAr: "بما أن النبرة انتقلت للنهاية، يبقى الحرف الأصلي ثابتاً بدون كسر: quer + és.",
        revealEs: "Vos querés / Vos tenés / Vos podés",
        explanationEn: "Because stress moves to the end, there is NO irregular stem change: querés, tenés, podés, venís!",
        explanationAr: "لأن النبرة تنتقل لآخر الكلمة، يختفي الشذوذ تماماً وتصبح الأفعال منتظمة ومباشرة: querés و tenés و podés.",
      },
      {
        id: "t1-ser",
        questionEn: "English 'you are' / Arabic 'أنتَ تكون' uses 'tú eres' in Spain. In Río de la Plata, an old polite plural form 'vosotros sois' shortened cleanly. Guess the 3-letter Argentine word for 'you are'!",
        questionAr: "الفصحى الإسبانية تستخدم tú eres. في الأرجنتين اختُصرت الصيغة القديمة vosotros sois إلى 3 أحرف فقط. خمن الكلمة!",
        hintEn: "Drop the 'i' from 'sois'.",
        hintAr: "احذف حرف i من sois.",
        revealEs: "Vos sos",
        explanationEn: "'Vos sos' means 'you are' across Argentina and Uruguay. Never irregular once you hear it!",
        explanationAr: "'Vos sos' تعني 'أنت تكون' في كل الأرجنتين وأوروغواي.",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "Notice how '¿Me das...?' (Can you give me?) replaces Spain's '¿Me pones?'. Add 'porfa' (short for por favor) to sound warm and local.",
        hostNoteAr: "لاحظ استخدام ¿Me das...؟ بدل ¿Me pones؟، وإضافة porfa (اختصار لـ por favor) تجعلك ودوداً كأهل البلد.",
        phraseEs: "Che, ¿me das un café con leche y dos medialunas, porfa?",
        standardEs: "Oye, ¿me pones un café con leche y dos cruasanes, por favor?",
        meaningEn: "Hey, can you give me a latte and two medialunas, please?",
        meaningAr: "لو سمحت، أعطني قهوة بالحليب واثنين كرواسان (ميديالونا).",
      },
      {
        hostNoteEn: "To agree enthusiastically, forget 'vale' and use '¡Dale!' (from dar = go ahead / sure!).",
        hostNoteAr: "للموافقة بحماس لا تستخدم vale الإسبانية، بل قل ¡Dale!",
        phraseEs: "¡Dale! ¿Querés las medialunas de manteca o de grasa?",
        standardEs: "¡Vale! ¿Quieres los cruasanes dulces o salados?",
        meaningEn: "Sure! Do you want sweet butter medialunas or savory ones?",
        meaningAr: "تمام! هل تريد الميديالونا بالزبدة الحلوة أم المالحة؟",
      },
    ],
    notesDialogue: [
      {
        speaker: "Camila (BA)",
        es: "¡Hola, Mateo! ¿Qué hacés? ¿Todo bien?",
        en: "Hey Mateo! How's it going? Everything good?",
        ar: "أهلاً ماتيو! كيف حالك؟ كله تمام؟",
        slangNoteEn: "'¿Qué hacés?' is a friendly greeting ('How are you?'), not literally asking your current chore.",
        slangNoteAr: "عبارة تحية ودودة بمعنى 'كيف الأحوال؟'.",
      },
      {
        speaker: "Mateo (BA)",
        es: "¡Camila! Todo tranqui, por suerte. ¿Vos querés tomar un café acá?",
        en: "Camila! All chill, luckily. Do you want to grab a coffee here?",
        ar: "كاميلا! كله هادئ وتمام. هل تريدين شرب قهوة هنا؟",
        slangNoteEn: "'Todo tranqui' = 'Todo tranquilo' (very Porteño shorthand).",
        slangNoteAr: "اختصار شائع جداً في الأرجنتين لكلمة tranquilo.",
      },
      {
        speaker: "Camila (BA)",
        es: "¡Dale, re! Che, ¿tenés hambre? Yo me pido dos medialunas de manteca.",
        en: "Sure, totally! Hey, are you hungry? I'm ordering two sweet medialunas.",
        ar: "يلا جداً! هل أنت جائع؟ سأطلب قطعتين ميديالونا بالزبدة.",
      },
      {
        speaker: "Mateo (BA)",
        es: "Yo también. Sos un diez por invitarme hoy.",
        en: "Me too. You're a 10/10 for inviting me today.",
        ar: "أنا أيضاً. أنت رائعة لدعوتي اليوم.",
      },
    ],
    pimsleurDrills: [
      {
        id: "p1-1",
        cueEn: "Say aloud in Argentine Spanish: 'Do you want coffee?'",
        cueAr: "انطقها بالأرجنتينية: هل تريد قهوة؟",
        breakdownEs: ["café", "querés café", "¿Vos querés café?"],
        targetEs: "¿Vos querés café?",
        accepted: ["vos queres cafe", "queres cafe"],
        pauseSeconds: 5,
      },
      {
        id: "p1-2",
        cueEn: "Say aloud: 'Sure! Give me two medialunas, please.'",
        cueAr: "انطقها: تمام! أعطني اثنتين ميديالونا من فضلك.",
        breakdownEs: ["porfa", "dos medialunas, porfa", "Me das dos medialunas, porfa", "¡Dale! Me das dos medialunas, porfa."],
        targetEs: "¡Dale! Me das dos medialunas, porfa.",
        accepted: ["dale me das dos medialunas porfa", "me das dos medialunas porfa"],
        pauseSeconds: 6,
      },
    ],
    comprehensionChecks: [
      {
        id: "c1-deduce",
        mode: "deduce",
        titleEn: "1. Pattern Logic (Language Transfer)",
        titleAr: "1. استنتاج القاعدة (Language Transfer)",
        promptEn: "Why does 'tener' become 'tenés' (not *tienés) with 'vos'?",
        promptAr: "لماذا يصبح الفعل tener بصيغة tenés (وليس *tienés) مع الضمير vos؟",
        options: [
          "The stress shifts to '-és', so the stem vowel stays unstressed and doesn't break",
          "Because 'tener' is only irregular in the past tense",
          "Because Argentinians never pronounce the letter 'i'",
        ],
        correctIndex: 0,
        feedbackEn: "Exact! Shifted end-stress keeps the stem completely regular.",
        feedbackAr: "صحيح تماماً! انتقال النبرة لنهاية الكلمة يحفظ أصل الفعل بلا تغيير.",
      },
      {
        id: "c1-listen",
        mode: "listen",
        titleEn: "2. Ear Check (Listening)",
        titleAr: "2. اختبار السمع (بدون قراءة مسبقة)",
        audioEs: "Che, ¿tenés hambre? Tomamos un café con medialunas.",
        promptEn: "Listen to the clip above. What did Camila ask and suggest?",
        promptAr: "استمع للمقطع الصوتي. ماذا سألت كاميلا وماذا اقترحت؟",
        options: [
          "Asked if you're hungry and suggested coffee with medialunas",
          "Asked what time the train leaves for Córdoba",
          "Asked for the check because she is in a rush",
        ],
        correctIndex: 0,
        feedbackEn: "You caught '¿tenés hambre?' and 'medialunas' clearly!",
        feedbackAr: "التقطت المعنى بدقة: هل أنت جائع + قهوة مع ميديالونا.",
      },
      {
        id: "c1-produce",
        mode: "produce",
        titleEn: "3. Active Recall (Speak or Type)",
        titleAr: "3. الاسترجاع النشط (نطق أو كتابة)",
        promptEn: "Produce in Argentine Spanish: 'Where are you from?' (using vos)",
        promptAr: "اكتب أو انطق بالأرجنتينية: من أين أنت؟ (باستخدام vos)",
        hintEs: "¿... de dónde ...?",
        targetEs: "¿Vos de dónde sos?",
        accepted: ["vos de donde sos", "de donde sos"],
        feedbackEn: "¡De diez! '¿Vos de dónde sos?' is pure Río de la Plata.",
        feedbackAr: "ممتاز! الصيغة الأرجنتينية الأصلية 100%.",
      },
      {
        id: "c1-nuance",
        mode: "nuance",
        titleEn: "4. Real-World Nuance",
        titleAr: "4. الفهم الثقافي والسياقي",
        promptEn: "If your Buenos Aires friend greets you with '¿Qué hacés, che?', what is the natural reply?",
        promptAr: "إذا قابلك صديق أرجنتيني وقال '¿Qué hacés, che?'، ما الرد الطبيعي؟",
        options: [
          "Todo tranqui, ¿y vos?",
          "Estoy leyendo la página doce ahora mismo.",
          "¡Vale, adiós!",
        ],
        correctIndex: 0,
        feedbackEn: "Spot on — '¿Qué hacés?' works as 'How are you doing?'.",
        feedbackAr: "صحيح! تُستخدم هنا للتحية وليس للسؤال الحرفي عن الفعل.",
      },
    ],
  },
  {
    id: "ep-02-sheismo-subte",
    number: 2,
    cefr: "A2",
    phaseId: "fase-1",
    durationMinutes: 10,
    xpReward: 85,
    titleEs: "Episodio 2: El Sheísmo en el Subte y el Bondi",
    titleEn: "Episode 2: The 'Sh' Sound, Subte & Bus Survival",
    titleAr: "الحلقة 2: صوت الشين (Sheísmo) والمترو والباص",
    summaryEn: "Crack the signature Buenos Aires 'll/y → sh' sound, learn transport verbs safely, and navigate Palermo with your SUBE card.",
    summaryAr: "تعلّم سر نطق ll/y بصوت ش في بوينس آيرس، وأفعال المواصلات الصحيحة مع بطاقة SUBE.",
    transferPrompts: [
      {
        id: "t2-sh",
        questionEn: "Arabic has 'ش' and English has 'sh'. When you see Spanish 'yo', 'calle', 'lluvia', 'llegar', what happens in Buenos Aires?",
        questionAr: "عندما ترى في الإسبانية أحرف yo / calle / lluvia / llegar، بأي صوت عربي مألوف ينطقها أهل بوينس آيرس؟",
        hintEn: "All double-L (ll) and consonant-Y sounds merge into one crisp sound.",
        hintAr: "كل ll و y تندمج في صوت واحد قوي.",
        revealEs: "yo → [sho] · calle → [ka-she] · llegar → [she-gar]",
        explanationEn: "Called 'sheísmo' — easy for Arabic & English speakers because you already own the /ʃ/ sound!",
        explanationAr: "يُسمى Sheísmo وهو سهل جداً للمتحدثين بالعربية لأنه يطابق حرف الشين (ش) تماماً!",
      },
      {
        id: "t2-cog",
        questionEn: "Many English '-tion' words came from Latin '-tione'. Can you convert 'station', 'direction', 'information' into Spanish automatically?",
        questionAr: "الكلمات الإنجليزية المنتهية بـ -tion تأتي من أصل لاتيني. كيف تتحول تلقائياً إلى الإسبانية (مثل station / information)؟",
        hintEn: "Change '-tion' to '-ción'.",
        hintAr: "حوّل -tion إلى -ción.",
        revealEs: "estación · dirección · información",
        explanationEn: "This single Language Transfer rule unlocks 1,000+ Spanish nouns instantly!",
        explanationAr: "هذه القاعدة وحدها تمنحك أكثر من ألف اسم إسباني بدون حفظ منفصل!",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "CRITICAL ARGENTINA RULE: Never say 'coger el autobús' for taking transit! Always say 'tomar' or 'agarrar' el bondi / el subte.",
        hostNoteAr: "قاعدة حاسمة في الأرجنتين: لا تستخدم فعل coger للركوب! استخدم دائمًا tomar أو agarrar.",
        phraseEs: "Tomate el Subte D hasta Palermo y bajate en Plaza Italia.",
        standardEs: "Coge el metro D hasta Palermo y bájate en Plaza Italia.",
        meaningEn: "Take Metro Line D to Palermo and get off at Plaza Italia.",
        meaningAr: "اركب مترو الخط D إلى باليرمو وانزل في بلازا إيطاليا.",
      },
    ],
    notesDialogue: [
      {
        speaker: "Sofía (BA)",
        es: "Che, llueve un montón. ¿Tenés saldo en la SUBE para el bondi?",
        en: "Hey, it's pouring. Do you have credit on your SUBE card for the bus?",
        ar: "يا صاح، تمطر بغزارة! هل معك رصيد في بطاقة SUBE للباص؟",
        slangNoteEn: "'Bondi' = city bus (originally from Brazilian tram tickets 'bond'). 'Llueve' sounds 'SHUE-ve'.",
        slangNoteAr: "Bondi = حافلة المدينة، وتنطق llueve بصوت ش.",
      },
      {
        speaker: "Tomás (BA)",
        es: "Sí, la cargué en el kiosco de la esquina. Mejor vamos en Subte hasta Callao.",
        en: "Yes, I topped it up at the corner shop. Better let's take the Subte to Callao.",
        ar: "نعم، شحنتها في الكشك على الزاوية. الأفضل نذهب بالمترو إلى محطة كاياو.",
      },
    ],
    pimsleurDrills: [
      {
        id: "p2-1",
        cueEn: "Say aloud with clear 'sh' sound: 'I live on Callao Street.'",
        cueAr: "انطقها بصوت الشين الواضح: أنا أعيش في شارع كاياو.",
        breakdownEs: ["calle Callao", "en la calle Callao", "Yo vivo en la calle Callao."],
        targetEs: "Yo vivo en la calle Callao.",
        accepted: ["yo vivo en la calle callao", "vivo en la calle callao"],
        pauseSeconds: 5,
      },
    ],
    comprehensionChecks: [
      {
        id: "c2-deduce",
        mode: "deduce",
        titleEn: "1. Pattern Transfer",
        titleAr: "1. استنتاج القاعدة",
        promptEn: "Using the '-tion → -ción' rule, how do you say 'attention' and 'station'?",
        promptAr: "باستخدام قاعدة -tion ← -ción، كيف نقول attention و station بالإسبانية؟",
        options: ["atención y estación", "atento y estato", "atención y estada"],
        correctIndex: 0,
        feedbackEn: "Two instant nouns unlocked without memorization!",
        feedbackAr: "رائع! استنتجت الكلمتين فورًا.",
      },
      {
        id: "c2-listen",
        mode: "listen",
        titleEn: "2. Listening Check",
        titleAr: "2. اختبار السمع",
        audioEs: "Tomate el Subte D y bajate en la estación Callao.",
        promptEn: "What did the speaker instruct you to do?",
        promptAr: "ماذا طلب منك المتحدث أن تفعل؟",
        options: [
          "Take Subte Line D and get off at Callao station",
          "Walk home because the metro is closed",
          "Buy a plane ticket to Córdoba",
        ],
        correctIndex: 0,
        feedbackEn: "Clear understanding of imperative 'tomate' & 'bajate'!",
        feedbackAr: "فهم دقيق لصيغتي الأمر tomate و bajate.",
      },
      {
        id: "c2-produce",
        mode: "produce",
        titleEn: "3. Active Recall",
        titleAr: "3. الاسترجاع النشط",
        promptEn: "Write in Argentine Spanish: 'It is raining on the street.'",
        promptAr: "اكتب بالإسبانية: إنها تمطر في الشارع.",
        hintEs: "Llueve en...",
        targetEs: "Llueve en la calle.",
        accepted: ["llueve en la calle"],
        feedbackEn: "Remember both 'll-' words sound like 'sh': SHUE-ve en la KA-she!",
        feedbackAr: "ممتاز، وتذكّر نطقهما بصوت ش في بوينس آيرس.",
      },
      {
        id: "c2-nuance",
        mode: "nuance",
        titleEn: "4. Safety Check",
        titleAr: "4. الدقة الثقافية",
        promptEn: "Which sentence avoids a major slang blunder in Argentina?",
        promptAr: "أي جملة تتجنب الخطأ اللغوي المحرج في الأرجنتين؟",
        options: [
          "Voy a tomar el bondi en la esquina.",
          "Voy a coger el autobús en la esquina.",
          "Voy a coger el metro ahora.",
        ],
        correctIndex: 0,
        feedbackEn: "Crucial cultural instinct saved!",
        feedbackAr: "اختيار ذكي وآمن 100%.",
      },
    ],
  },
  {
    id: "ep-03-mate-imperativos",
    number: 3,
    cefr: "B1",
    phaseId: "fase-2",
    durationMinutes: 10,
    xpReward: 90,
    titleEs: "Episodio 3: Vení, Sentate y Tomemos Unos Mates",
    titleEn: "Episode 3: Voseo Commands & The Sacred Mate Code",
    titleAr: "الحلقة 3: صيغة الأمر الأرجنتينية وقوانين جلسة المتة",
    summaryEn: "Master voseo commands by dropping final -r and learn the unspoken rules of sharing mate in an Argentine park.",
    summaryAr: "اتقن أفعال الأمر الأرجنتينية السهلة وتعرّف على آداب مشاركة المتة في حدائق بوينس آيرس.",
    transferPrompts: [
      {
        id: "t3-imp",
        questionEn: "Compare infinitives: hablar, comer, venir, decir. To tell a friend 'Speak! Come! Tell me!' in Argentina, you just drop '-r' and stress the last vowel! Test this with 'venir' and 'salir'.",
        questionAr: "قارن المصادر hablar / venir / decir. لتحويلها لصيغة الأمر مع vos في الأرجنتين، احذف حرف r الأخير وشدّد الحرف الأخير! جرّب ذلك مع venir و salir.",
        hintEn: "Even verbs irregular in Spain ('ven', 'di', 'haz', 'ten', 'sal') become 100% regular except 'ir → andá'!",
        hintAr: "حتى الأفعال الشاذة في إسبانيا تصبح منتظمة في الأرجنتين بمجرد حذف حرف r!",
        revealEs: "vení · salí · decí · hacé · tené · poné",
        explanationEn: "Voseo commands have almost ZERO irregular verbs (only ir → andá). So much easier!",
        explanationAr: "صيغة الأمر الأرجنتينية تخلو تقريباً من الشواذ باستثناء فعل ir الذي يصبح andá!",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "Attach object pronouns directly to the stressed command: decí + me → decime, sentar + te → sentate!",
        hostNoteAr: "نضيف الضمائر مباشرة في نهاية الأمر المشدّد: decime (قل لي)، sentate (اجلس).",
        phraseEs: "Vení, sentate en el pasto y pasame el termo.",
        standardEs: "Ven, siéntate en el césped y pásame el termo.",
        meaningEn: "Come, sit on the grass and pass me the thermos.",
        meaningAr: "تعالَ، اجلس على العشب وناولني الترمس.",
      },
    ],
    notesDialogue: [
      {
        speaker: "Camila (BA)",
        es: "Che, sentate acá bajo la sombra. ¿Lo tomás amargo o dulce?",
        en: "Hey, sit over here in the shade. Do you drink mate bitter or sweet?",
        ar: "اجلس هنا في الظل. هل تشرب المتة سادة أم بسكر؟",
      },
      {
        speaker: "Mateo (BA)",
        es: "Amargo, obvio. ¡Pero no digas gracias hasta que no quieras más, eh!",
        en: "Bitter, obviously. Just don't say thank you until you don't want any more!",
        ar: "سادة طبعاً. لكن لا تقل شكراً إلا عندما تكتفي ولا تريد دوراً جديداً!",
        slangNoteEn: "Mate circulates clockwise; touching/stirring the bombilla offends the host ('cebador').",
        slangNoteAr: "الـ cebador هو من يصب المتة للجميع، وتحريك المصاصة خطأ شائع.",
      },
    ],
    pimsleurDrills: [
      {
        id: "p3-1",
        cueEn: "Tell your friend in Argentine Spanish: 'Come here and tell me the truth!'",
        cueAr: "قل لصديقك بالأرجنتينية: تعالَ وأخبرني الحقيقة!",
        breakdownEs: ["la verdad", "decime la verdad", "Vení acá y decime la verdad."],
        targetEs: "Vení acá y decime la verdad.",
        accepted: ["veni aca y decime la verdad", "veni y decime la verdad"],
        pauseSeconds: 5,
      },
    ],
    comprehensionChecks: [
      {
        id: "c3-deduce",
        mode: "deduce",
        titleEn: "1. Pattern Logic",
        titleAr: "1. استنتاج القاعدة",
        promptEn: "How does 'hacer' (to do) form its Argentine informal command?",
        promptAr: "كيف نصوغ فعل الأمر من hacer (افعل) في الأرجنتين؟",
        options: ["hacé (regular drop -r!)", "haz (irregular Spain form)", "hacerte"],
        correctIndex: 0,
        feedbackEn: "Drop -r + accent on final -é = hacé!",
        feedbackAr: "صحيح! hacé (وهي أسهل من صيغة إسبانيا الشاذة).",
      },
      {
        id: "c3-listen",
        mode: "listen",
        titleEn: "2. Listening Check",
        titleAr: "2. اختبار السمع",
        audioEs: "Pasame el mate amargo, pero no muevas la bombilla.",
        promptEn: "What two things did the speaker ask?",
        promptAr: "ما الأمران اللذان طلبهما المتحدث؟",
        options: [
          "Pass the bitter mate and don't move the metal straw",
          "Add three spoons of sugar and stir hard",
          "Pour cold water into the coffee pot",
        ],
        correctIndex: 0,
        feedbackEn: "You caught both 'amargo' and 'bombilla'!",
        feedbackAr: "التقطت المقصود بدقة.",
      },
      {
        id: "c3-produce",
        mode: "produce",
        titleEn: "3. Active Recall",
        titleAr: "3. الاسترجاع النشط",
        promptEn: "Translate into Argentine Spanish: 'Sit down here!' (vos)",
        promptAr: "ترجم للأرجنتينية: اجلس هنا!",
        hintEs: "Sent... acá",
        targetEs: "Sentate acá.",
        accepted: ["sentate aca", "sentate aqui"],
        feedbackEn: "Perfect stress placement: sen-TA-te!",
        feedbackAr: "ممتاز!",
      },
      {
        id: "c3-nuance",
        mode: "nuance",
        titleEn: "4. Mate Protocol",
        titleAr: "4. قاعدة الثقافة",
        promptEn: "While sharing mate in a park, you say 'Gracias' right after finishing your turn. What happens next?",
        promptAr: "أثناء شرب المتة في المتنزه، قلت Gracias فور انتهاء دورك. ماذا سيفعل المضيف؟",
        options: [
          "The host skips you on the next rounds (thinks you are done)",
          "The host immediately hands you another cup faster",
          "Everyone stands up and leaves",
        ],
        correctIndex: 0,
        feedbackEn: "Exactly! Save 'gracias' only for your final sip.",
        feedbackAr: "نعم! كلمة شكراً تعني 'اكتفيت' في جلسة المتة.",
      },
    ],
  },
  {
    id: "ep-04-lunfardo-laburo",
    number: 4,
    cefr: "B1",
    phaseId: "fase-2",
    durationMinutes: 10,
    xpReward: 95,
    titleEs: "Episodio 4: Laburo, Guita y Gente Piola",
    titleEn: "Episode 4: Lunfardo Roots — Work, Money & Cool Plans",
    titleAr: "الحلقة 4: جذور اللونفاردو — الشغل والمال والخطط الرائعة",
    summaryEn: "Discover why Argentine slang sounds half-Italian, decode laburar/guita/fiaca/quilombo, and sound natural with coworkers.",
    summaryAr: "اكتشف التأثير الإيطالي في عامية الأرجنتين واستخدم كلمات الشغل والمال اليومية بطلاقة.",
    transferPrompts: [
      {
        id: "t4-ita",
        questionEn: "Over 60% of Buenos Aires has Italian heritage. Italian uses 'lavorare' (work) and 'mangiare/morfar'. Look at 'laburar': once you know the stem 'labur-', can you form 'I work' and 'vos work'?",
        questionAr: "أكثر من نصف أهل بوينس آيرس من أصول إيطالية. الفعل الإيطالي lavorare أصبح في الأرجنتين laburar. كيف تصرّفه لـ 'أنا أعمل' و 'أنت (vos) تعمل'؟",
        hintEn: "It behaves as a completely regular -ar verb!",
        hintAr: "يتصرف كفعل -ar منتظم تماماً.",
        revealEs: "yo laburo · vos laburás",
        explanationEn: "Italian roots follow clean Spanish -ar rules: laburo (noun = job), laburás (you work), laburando (working).",
        explanationAr: "الكلمات الإيطالية الأصل تأخذ تصريفات الإسبانية المنتظمة: laburo / laburás.",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "'Quilombo' simply means 'a mess / chaos' in everyday friendly Argentine speech (never shocking when referring to traffic or a messy desk!).",
        hostNoteAr: "كلمة quilombo تعني في الأرجنتين اليومية 'فوضى أو زحام شديد' وتُقال بودّ لوصف المكتب أو المرور.",
        phraseEs: "Qué quilombo el tránsito hoy, pero la oficina estuvo re piola.",
        standardEs: "Qué lío el tráfico hoy, pero en la oficina se estuvo muy bien.",
        meaningEn: "What chaos the traffic was today, though the office was super chill.",
        meaningAr: "يا لها من فوضى في المرور اليوم، لكن المكتب كان مريحاً ورائعاً.",
      },
    ],
    notesDialogue: [
      {
        speaker: "Tomás (BA)",
        es: "Qué fiaca madrugar los lunes... encima tengo mil quilombos en el laburo.",
        en: "Such laziness getting up early on Mondays... plus I have a ton of messes at work.",
        ar: "يا للكسل عند الاستيقاظ مبكراً يوم الإثنين... وفوق ذلك عندي مشاكل وزحمة شغل.",
      },
      {
        speaker: "Sofía (BA)",
        es: "Tranca, después cobrás la guita y nos tomamos una birra en Palermo.",
        en: "Chill, afterwards you get paid your cash and we'll grab a beer/drink in Palermo.",
        ar: "هدئ أعصابك، بعد ذلك تقبض راتبك ونخرج لجلسة لطيفة في باليرمو.",
      },
    ],
    pimsleurDrills: [
      {
        id: "p4-1",
        cueEn: "Say in Porteño Spanish: 'I work a lot, and the team is super cool.'",
        cueAr: "قل بالأرجنتينية: أعمل كثيراً، والفريق لطيف جداً.",
        breakdownEs: ["es re piola", "el equipo es re piola", "Laburo mucho y el equipo es re piola."],
        targetEs: "Laburo mucho y el equipo es re piola.",
        accepted: ["laburo mucho y el equipo es re piola"],
        pauseSeconds: 5,
      },
    ],
    comprehensionChecks: [
      {
        id: "c4-deduce",
        mode: "deduce",
        titleEn: "1. Root Deduction",
        titleAr: "1. استنتاج الجذر",
        promptEn: "From Italian 'lavorare', how do you say 'Are you working tomorrow?' with vos?",
        promptAr: "من الفعل laburar، كيف تسأل صديقاً: 'هل تعمل غداً؟'",
        options: ["¿Mañana laburás?", "¿Mañana laburís?", "¿Mañana labueras?"],
        correctIndex: 0,
        feedbackEn: "-ar verbs end in -ás for vos: laburás, trabajás, hablás!",
        feedbackAr: "أحسنت! أفعال -ar تأخذ -ás مع vos.",
      },
      {
        id: "c4-listen",
        mode: "listen",
        titleEn: "2. Listening Check",
        titleAr: "2. اختبار السمع",
        audioEs: "Hoy tengo mucha fiaca, pero igual tengo que ir a laburar.",
        promptEn: "How is the speaker feeling right now?",
        promptAr: "بم يشعر المتحدث الآن؟",
        options: [
          "Feeling very lazy, yet still has to go to work",
          "Super energetic to run a marathon",
          "Lost his wallet on the train",
        ],
        correctIndex: 0,
        feedbackEn: "Fiaca + laburar nailed!",
        feedbackAr: "فهم دقيق لكلمتي fiaca و laburar.",
      },
      {
        id: "c4-produce",
        mode: "produce",
        titleEn: "3. Active Recall",
        titleAr: "3. الاسترجاع النشط",
        promptEn: "Write the Argentine word for 'super cool / nice' (after 're'):",
        promptAr: "اكتب الصفة الأرجنتينية بمعنى 'لطيف/رائع' التي تأتي بعد re:",
        hintEs: "re ...",
        targetEs: "re piola",
        accepted: ["piola", "re piola", "copado", "re copado"],
        feedbackEn: "'Re piola' or 're copado' works effortlessly!",
        feedbackAr: "رائع!",
      },
      {
        id: "c4-nuance",
        mode: "nuance",
        titleEn: "4. Meaning in Context",
        titleAr: "4. الدقة السياقية",
        promptEn: "What does 'juntar guita' mean in casual Buenos Aires speech?",
        promptAr: "ماذا يعني تعبير 'juntar guita' في الشارع الأرجنتيني؟",
        options: ["Save / earn money", "Buy concert tickets", "Cook pasta for dinner"],
        correctIndex: 0,
        feedbackEn: "Guita = money/cash.",
        feedbackAr: "صحيح! guita تعني المال.",
      },
    ],
  },
  {
    id: "ep-05-vesre-tonada",
    number: 5,
    cefr: "B2",
    phaseId: "fase-3",
    durationMinutes: 11,
    xpReward: 105,
    titleEs: "Episodio 5: Vesre, Aspiración de -s y Tonada",
    titleEn: "Episode 5: Vesre Wordplay, Aspirated -s & Melodic Cadence",
    titleAr: "الحلقة 5: قلب الكلمات (Vesre) وتخفيف حرف S واللحن البورتينيو",
    summaryEn: "Hear how Buenos Aires weakens syllable-final -s and flips syllables (feca, garpar, bondi) with Italian musicality.",
    summaryAr: "تعرّف على سر النبرة الموسيقية لأهل بوينس آيرس وتخفيف حرف s وأسلوب قلب المقاطع vesre.",
    transferPrompts: [
      {
        id: "t5-vesre",
        questionEn: "'Vesre' literally comes from flipping the syllables of 'revés' (backwards). Flip 'ca-fé' and 'pa-gar' to predict the Porteño slang words!",
        questionAr: "أسلوب Vesre يأتي من قلب مقاطع كلمة revés نفسها (بالعكس). اقلب مقاطع ca-fé و pa-gar لتتوقع الكلمتين الأرجنتينيتين!",
        hintEn: "Swap the two syllables and tweak spelling to match pronunciation.",
        hintAr: "بدّل المقطع الثاني مكان الأول.",
        revealEs: "café → feca · pagar → garpar · tango → gotán",
        explanationEn: "Still wildly popular in cafes and friendly banter: '¿Tomamos un feca y garpamos a medias?'",
        explanationAr: "ما زالت متداولة جداً في المقاهي والأحاديث الودودة.",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "Notice 'capaz que...' triggers either indicative or subjunctive in Argentina, whereas textbooks insist on 'quizás' + subjunctive.",
        hostNoteAr: "تعبير capaz que في الأرجنتين مرن جداً ويغنيك عن تعقيدات quizás في الكلام السريع.",
        phraseEs: "Capaz que nos vemos a las seis; ¡bancame en la esquina!",
        standardEs: "Quizás nos veamos a las seis; ¡espérame en la esquina!",
        meaningEn: "Maybe we'll meet at six; wait for me at the corner!",
        meaningAr: "احتمال نلتقي الساعة السادسة؛ انتظرني على الناصية!",
      },
    ],
    notesDialogue: [
      {
        speaker: "Camila (BA)",
        es: "Che, ¿vamos a tomar un feca antes de la reunión? No nos queda mucho tiempo.",
        en: "Hey, shall we grab a coffee before the meeting? We don't have much time.",
        ar: "يلا نشرب قهوة سريعة قبل الاجتماع؟ لم يبق معنا وقت طويل.",
      },
      {
        speaker: "Mateo (BA)",
        es: "¡De una! Igual garpo yo hoy, que ayer vos invitaste las empanadas.",
        en: "Count me in! I'll pay today anyway, since yesterday you treated us to empanadas.",
        ar: "موافق فوراً! على كل حال أنا سأدفع اليوم لأنك عزمتينا على الإمباناداس أمس.",
      },
    ],
    pimsleurDrills: [
      {
        id: "p5-1",
        cueEn: "Say aloud: 'Hold on a second for me, maybe it will rain!'",
        cueAr: "انطقها بالأرجنتينية: انتظرني لحظة، احتمال تمطر!",
        breakdownEs: ["llueve", "capaz que llueve", "Bancame un toque, capaz que llueve."],
        targetEs: "Bancame un toque, capaz que llueve.",
        accepted: ["bancame un toque capaz que llueve", "bancame capaz que llueve"],
        pauseSeconds: 6,
      },
    ],
    comprehensionChecks: [
      {
        id: "c5-deduce",
        mode: "deduce",
        titleEn: "1. Vesre Puzzle",
        titleAr: "1. لغز الـ Vesre",
        promptEn: "If 'revés → vesre' and 'café → feca', what word does 'gotán' come from?",
        promptAr: "على نفس قاعدة قلب المقاطع، ما أصل كلمة gotán؟",
        options: ["tango", "gato", "goma"],
        correctIndex: 0,
        feedbackEn: "tan-go → go-tán!",
        feedbackAr: "صحيح! tan-go ← go-tán.",
      },
      {
        id: "c5-listen",
        mode: "listen",
        titleEn: "2. Listening Check",
        titleAr: "2. اختبار السمع",
        audioEs: "De una, hoy garpo yo el feca y mañana arreglamos.",
        promptEn: "What did Mateo agree to do?",
        promptAr: "على ماذا وافق ماتيو؟",
        options: [
          "Agreed immediately to pay for today's coffee",
          "Declined because he forgot his wallet",
          "Suggested ordering pizza tomorrow",
        ],
        correctIndex: 0,
        feedbackEn: "'De una' (right away / yes!) + 'garpo' (I pay).",
        feedbackAr: "ممتاز! de una تعني فوراً وبالتأكيد.",
      },
      {
        id: "c5-produce",
        mode: "produce",
        titleEn: "3. Active Recall",
        titleAr: "3. الاسترجاع النشط",
        promptEn: "Produce in Argentine Spanish: 'Wait for me a second!' (bancar)",
        promptAr: "انطق أو اكتب بالأرجنتينية: انتظرني ثانية! (باستخدام bancar)",
        hintEs: "Ban... un toque",
        targetEs: "Bancame un toque.",
        accepted: ["bancame un toque", "bancame"],
        feedbackEn: "Pure Buenos Aires fluency!",
        feedbackAr: "طلاقة أرجنتينية أصيلة!",
      },
      {
        id: "c5-nuance",
        mode: "nuance",
        titleEn: "4. Pronunciation Nuance",
        titleAr: "4. دقة النطق",
        promptEn: "When a Porteño says 'No nos vemos a las dos' rapidly, what happens to the '-s' sounds?",
        promptAr: "عندما ينطق الأرجنتيني 'No nos vemos a las dos' بسرعة، ماذا يحدث لحرف s؟",
        options: [
          "They soften into a light breathy /h/ sound",
          "They turn into Spain's 'th' (/θ/)",
          "They become silent and add an extra vowel",
        ],
        correctIndex: 0,
        feedbackEn: "Aspirating -s is normal across Río de la Plata everyday speech.",
        feedbackAr: "صحيح، تهمس s مثل الهاء الخفيفة في الوصل السريع.",
      },
    ],
  },
  {
    id: "ep-06-debate-asado",
    number: 6,
    cefr: "B2",
    phaseId: "fase-3",
    durationMinutes: 11,
    xpReward: 110,
    titleEs: "Episodio 6: Sobremesa, Asado y Debate Apasionado",
    titleEn: "Episode 6: Sunday Asado, Sobremesa & Expressing Opinions",
    titleAr: "الحلقة 6: الأسادو وجلسة ما بعد الغداء (Sobremesa) والنقاش الحر",
    summaryEn: "Practice passionate yet warm Argentine debate connectors ('a mí me parece', 'ni ahí', 'posta', 'por suerte') around a Sunday grill.",
    summaryAr: "تدرّب على أدوات التعبير عن الرأي والدهشة في النقاشات الأرجنتينية الدافئة حول مائدة الأحد.",
    transferPrompts: [
      {
        id: "t6-parecer",
        questionEn: "Just like 'me gusta' literally means 'it pleases me', how do you structure 'It seems to me that...' using 'parecer'?",
        questionAr: "كما نستخدم me gusta (يُعجبني)، كيف تصوغ عبارة 'يبدو لي أن...' باستخدام الفعل parecer؟",
        hintEn: "Pronoun (me / te / nos) + parece + que...",
        hintAr: "ضمير المفعول + parece + que.",
        revealEs: "A mí me parece que...",
        explanationEn: "Adding 'A mí' at the start adds emphasis when defending your point at an Argentine dinner table!",
        explanationAr: "إضافة A mí في البداية تمنح رأيك ثقلاً ودفئاً في الحوار.",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "'Posta' works as both 'real/true' (¿Posta? = Really?!) and 'the truth' (decime la posta).",
        hostNoteAr: "كلمة posta تعني الحقيقة أو 'بجد؟!' عندما تُقال كسؤال.",
        phraseEs: "¿Posta me decís? ¡No te la puedo creer, salió de diez!",
        standardEs: "¿En serio me lo dices? No me lo puedo creer, ¡salió genial!",
        meaningEn: "Are you telling me for real? I can't believe it — it turned out 10/10!",
        meaningAr: "هل تتحدث بجد؟ لا أصدق، لقد نجح بشكل خرافي (10/10)!",
      },
    ],
    notesDialogue: [
      {
        speaker: "Sofía (BA)",
        es: "Che, un aplauso para el asador, ¡esta carne se deshace sola!",
        en: "Hey, applause for the grill master — this beef melts on its own!",
        ar: "تحية للشوّاء يا جماعة، هذا اللحم يذوب لوحده!",
      },
      {
        speaker: "Tomás (BA)",
        es: "Posta, a mí me parece que es el mejor asado del año. ¿Seguimos la sobremesa con café?",
        en: "For real, I think it's the best asado of the year. Shall we continue chatting after lunch with coffee?",
        ar: "حقيقةً أظن أنه أفضل شواء هذا العام. هل نكمل السمرة مع القهوة؟",
      },
    ],
    pimsleurDrills: [
      {
        id: "p6-1",
        cueEn: "Express strong agreement at dinner: 'Really? I think it turned out 10/10!'",
        cueAr: "عبّر عن إعجابك بالحماس الأرجنتيني: بجد؟ أظن أنه طلع ممتاز 10/10!",
        breakdownEs: ["salió de diez", "me parece que salió de diez", "¿Posta? A mí me parece que salió de diez."],
        targetEs: "¿Posta? A mí me parece que salió de diez.",
        accepted: ["posta a mi me parece que salio de diez", "a mi me parece que salio de diez"],
        pauseSeconds: 6,
      },
    ],
    comprehensionChecks: [
      {
        id: "c6-deduce",
        mode: "deduce",
        titleEn: "1. Opinion Structure",
        titleAr: "1. بنية الرأي",
        promptEn: "How does Spanish express 'I think / It seems to me' using 'parecer'?",
        promptAr: "كيف تُعبّر عن 'في رأيي / يبدو لي' بالفعل parecer؟",
        options: ["A mí me parece que...", "Yo parezo que...", "Mi parece soy..."],
        correctIndex: 0,
        feedbackEn: "Matches the gustar/importar indirect-object pattern!",
        feedbackAr: "ممتاز، نفس نمط الفعل gustar تماماً.",
      },
      {
        id: "c6-listen",
        mode: "listen",
        titleEn: "2. Listening Check",
        titleAr: "2. اختبار السمع",
        audioEs: "¿Posta pensás viajar a Bariloche en julio? ¡Vas a flashear con la nieve!",
        promptEn: "What is the speaker reacting to?",
        promptAr: "على ماذا يتفاعل المتحدث بحماس؟",
        options: [
          "Traveling to Bariloche in July and seeing amazing snow",
          "Buying new shoes in Palermo tomorrow",
          "Working overtime next Sunday",
        ],
        correctIndex: 0,
        feedbackEn: "Note 'flashear' = be amazed / mind-blown!",
        feedbackAr: "صحيح! ولاحظ كلمة flashear بمعنى ينبهر بشدة.",
      },
      {
        id: "c6-produce",
        mode: "produce",
        titleEn: "3. Active Recall",
        titleAr: "3. الاسترجاع النشط",
        promptEn: "Write in Argentine Spanish: 'A round of applause for the grill master!'",
        promptAr: "اكتب بالأرجنتينية: تصفيق لصاحب الشواء!",
        hintEs: "Un aplauso...",
        targetEs: "Un aplauso para el asador.",
        accepted: ["un aplauso para el asador"],
        feedbackEn: "Every Argentine table loves hearing this!",
        feedbackAr: "أجمل مجاملة على المائدة الأرجنتينية!",
      },
      {
        id: "c6-nuance",
        mode: "nuance",
        titleEn: "4. Cultural Register",
        titleAr: "4. الوعي الثقافي",
        promptEn: "What is 'la sobremesa' in Argentina?",
        promptAr: "ما المقصود بـ 'la sobremesa' في الثقافة الأرجنتينية؟",
        options: [
          "Long warm conversation sitting around the table long after finishing the meal",
          "The bill brought by the waiter before dessert",
          "Cleaning dishes immediately after eating",
        ],
        correctIndex: 0,
        feedbackEn: "Sobremesa is sacred social glue across Argentina!",
        feedbackAr: "نعم! سمرة الكلام الطويلة حول المائدة بعد الأكل.",
      },
    ],
  },
  {
    id: "ep-07-literatura-calle",
    number: 7,
    cefr: "C1",
    phaseId: "fase-4",
    durationMinutes: 12,
    xpReward: 120,
    titleEs: "Episodio 7: Del Subjuntivo Porteño a Cortázar",
    titleEn: "Episode 7: Register Shifting — Street Slang vs. C1 Discourse",
    titleAr: "الحلقة 7: التنقل بين لغة الشارع والأسلوب الأدبي والمهني المتقدم C1",
    summaryEn: "Switch smoothly between workplace politeness ('disculpá que te joda, ¿viste?') and expressive C1 subjunctive nuance.",
    summaryAr: "أتقن تبديل المستوى اللغوي بين العامية الدافئة والأسلوب المهني والأدبي في بوينس آيرس.",
    transferPrompts: [
      {
        id: "t7-sub",
        questionEn: "Compare 'No te olvides' (neutral) vs 'No te olvidés' (stressed Argentine punch). In polite Buenos Aires speech, which one dominates negative advice?",
        questionAr: "في النهي المهذب بالأرجنتين، أي صيغة يفضلها المتحدثون غالباً: No te olvides أم الصيغة المشدّدة No te olvidés؟",
        hintEn: "Stressed negative voseo adds sharp emotional insistence; neutral form sounds warmer.",
        hintAr: "الصيغة المشددة تُستخدم للإلحاح أو الانفعال الحاد، بينما غير المشددة أكثر سلاسة.",
        revealEs: "No te olvides (warm) vs. No me digás eso (emphatic)",
        explanationEn: "Mastering BOTH lets you control emotional temperature just like a native Buenos Aires speaker.",
        explanationAr: "إتقان الفارق يمنحك تحكماً حقيقياً في نبرة المشاعر والأسلوب.",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "'Hacerse cargo' means 'to own up / take responsibility' — common in both office meetings and personal heart-to-hearts.",
        hostNoteAr: "تعبير hacerse cargo يعني 'تحمّل المسؤولية' ويُستخدم في العمل والمحادثات الجادة.",
        phraseEs: "Disculpá que insista, pero tenemos que hacernos cargo del proyecto.",
        standardEs: "Disculpa que insista, pero debemos responsabilizarnos del proyecto.",
        meaningEn: "Sorry to insist, but we have to take ownership of the project.",
        meaningAr: "اعذرني على الإصرار، لكن علينا تحمّل مسؤولية المشروع.",
      },
    ],
    notesDialogue: [
      {
        speaker: "Camila (BA)",
        es: "Che, disculpá que te interrumpa, ¿viste si el cliente aprobó el presupuesto?",
        en: "Hey, sorry to interrupt — did you happen to see if the client approved the budget?",
        ar: "اعذرني على المقاطعة، هل لاحظت إن وافق العميل على الميزانية؟",
      },
      {
        speaker: "Mateo (BA)",
        es: "Todavía no, pero quédate tranquila: apenas responda, te lo reenvío al toque.",
        en: "Not yet, but stay calm: as soon as they reply, I'll forward it to you right away.",
        ar: "ليس بعد، لكن اطمئنّي: بمجرد أن يردّ سأعيد إرساله لك فوراً.",
        slangNoteEn: "'Al toque' = instantly / right away. 'Apenas responda' takes subjunctive because the event hasn't happened yet.",
        slangNoteAr: "al toque = فوراً، و apenas responda تأخذ المنصوب لأنها لم تحدث بعد.",
      },
    ],
    pimsleurDrills: [
      {
        id: "p7-1",
        cueEn: "Say politely in Buenos Aires office Spanish: 'As soon as they reply, let me know!'",
        cueAr: "قل بلباقة مهنية أرجنتينية: بمجرد أن يردوا، أخبرني!",
        breakdownEs: ["avisame", "apenas respondan", "Apenas respondan, avisame al toque."],
        targetEs: "Apenas respondan, avisame al toque.",
        accepted: ["apenas respondan avisame al toque", "apenas respondan avisame"],
        pauseSeconds: 6,
      },
    ],
    comprehensionChecks: [
      {
        id: "c7-deduce",
        mode: "deduce",
        titleEn: "1. Subjunctive Logic",
        titleAr: "1. منطق الصيغة المنصوبة",
        promptEn: "Why does 'apenas responda' use subjunctive 'responda' instead of 'responde'?",
        promptAr: "لماذا جاء الفعل responda في الصيغة المنصوبة هنا؟",
        options: [
          "Because the reply lies in the uncertain future (not completed yet)",
          "Because 'apenas' only ever describes yesterday",
          "Because the subject is plural",
        ],
        correctIndex: 0,
        feedbackEn: "Future time triggers (cuando / apenas / en cuanto) always call for subjunctive!",
        feedbackAr: "ممتاز! الروابط الزمنية للمستقبل تتبعها صيغة المنصوب.",
      },
      {
        id: "c7-listen",
        mode: "listen",
        titleEn: "2. Listening Check",
        titleAr: "2. اختبار السمع",
        audioEs: "Quedate tranquilo que apenas llegue el mail, te aviso al toque.",
        promptEn: "What reassurance did Mateo give?",
        promptAr: "ما الطمأنة التي قدمها ماتيو؟",
        options: [
          "Don't worry, as soon as the email arrives I'll tell you right away",
          "We missed the deadline last Friday",
          "Please call the office tomorrow morning",
        ],
        correctIndex: 0,
        feedbackEn: "'Quedate tranquilo' + 'al toque' caught cleanly!",
        feedbackAr: "فهم متقن!",
      },
      {
        id: "c7-produce",
        mode: "produce",
        titleEn: "3. Active Recall",
        titleAr: "3. الاسترجاع النشط",
        promptEn: "Translate into natural Argentine workplace speech: 'Take ownership of the mistake.'",
        promptAr: "ترجم بأسلوب أرجنتيني أصيل: تحمّل مسؤولية الخطأ.",
        hintEs: "Hacete ... del error.",
        targetEs: "Hacete cargo del error.",
        accepted: ["hacete cargo del error", "hacete cargo"],
        feedbackEn: "Sharp C1 command: ha-CE-te CAR-go!",
        feedbackAr: "ممتاز!",
      },
      {
        id: "c7-nuance",
        mode: "nuance",
        titleEn: "4. Pragmatic Control",
        titleAr: "4. التحكم في النبرة",
        promptEn: "How does '¿viste?' work inside 'Disculpá que te joda, ¿viste si mandaron el mail?'?",
        promptAr: "ما أثر كلمة ¿viste؟ في هذا السؤال المهذب؟",
        options: [
          "Softens the interruption with conversational rapport",
          "Turns the sentence into an angry complaint",
          "Refers strictly to wearing clothes",
        ],
        correctIndex: 0,
        feedbackEn: "Native discourse softening mastered!",
        feedbackAr: "تحكم دقيق بالنبرة.",
      },
    ],
  },
  {
    id: "ep-08-maestria-rioplatense",
    number: 8,
    cefr: "C2",
    phaseId: "fase-4",
    durationMinutes: 12,
    xpReward: 150,
    titleEs: "Episodio 8: Maestría Porteña — Humor, Ironía y Fluidez Total",
    titleEn: "Episode 8: C2 Mastery — Irony, Double Clitics & Native Speed",
    titleAr: "الحلقة 8: إتقان C2 — الفكاهة والضمائر المركبة والسرعة الطبيعية",
    summaryEn: "Tie together 150 days of Spanish + Rioplatense immersion: double-clitic voseo commands, subtle banter ('gastadas'), and spontaneous expression.",
    summaryAr: "تتويج خطة الـ 150 يوماً: دمج الضمائر مع أمر vos، وفهم الدعابة الأرجنتينية السريعة والتعبير التلقائي.",
    transferPrompts: [
      {
        id: "t8-clitics",
        questionEn: "Combine affirmative voseo command + indirect object ('me') + direct object ('lo' = it). Where does stress stay when two pronouns attach to 'decí' or 'mandá'?",
        questionAr: "عند دمج فعل أمر أرجنتيني مثل decí أو mandá مع ضميرين معاً (me + lo)، أين تبقى النبرة الصوتية؟",
        hintEn: "The stress stays firmly on the verb stem vowel: decí-me-lo, mandá-me-lo.",
        hintAr: "تبقى النبرة ثابتة على مقطع الفعل نفسه: de-CÍ-me-lo / man-DÁ-me-lo.",
        revealEs: "decímelo · mandámelo · traémelo · explicámelo",
        explanationEn: "One accented pattern handles every double-clitic command in Buenos Aires!",
        explanationAr: "نمط واحد منتظم يغطي كل الأوامر المركبة بوضوح وسلاسة!",
      },
    ],
    coffeeBreak: [
      {
        hostNoteEn: "Friendly teasing ('gastadas' / 'cargar a alguien') shows affection in Argentina — never take lighthearted banter as hostility when smiled!",
        hostNoteAr: "المزاح الخفيف (gastadas) علامة مودة وصداقة قوية في الأرجنتين.",
        phraseEs: "No me cargués, che — ¡decímelo sin chamuyo!",
        standardEs: "No te burles de mí, ¡dímelo sin rodeos!",
        meaningEn: "Stop teasing me — tell it to me straight without smooth-talk!",
        meaningAr: "لا تمازحني/تسخر مني الآن — قلها لي مباشرة بلا مراوغة!",
      },
    ],
    notesDialogue: [
      {
        speaker: "Tomás (BA)",
        es: "Che, si ya armaste la presentación, mandámela hoy así la pulimos juntos mañana.",
        en: "Hey, if you already built the presentation, send it to me today so we polish it together tomorrow.",
        ar: "إذا كنت قد جهزت العرض التقديمي، أرسله لي اليوم حتى نصقله معاً غداً.",
      },
      {
        speaker: "Sofía (BA)",
        es: "Obvio, bancame diez minutos que la exporto y quedamos de diez para el lunes.",
        en: "Obviously, give me ten minutes to export it and we'll be set 10/10 for Monday.",
        ar: "طبعاً، انتظرني عشر دقائق لأصدّره وسنكون جاهزين 10/10 ليوم الإثنين.",
      },
    ],
    pimsleurDrills: [
      {
        id: "p8-1",
        cueEn: "Say rapidly: 'Explain it to me directly, don't bluff me!'",
        cueAr: "انطقها بسرعة وثقة: اشرحه لي مباشرة، لا تراوغني!",
        breakdownEs: ["sin chamuyo", "explicámelo sin chamuyo", "Explicámelo directo, sin chamuyo."],
        targetEs: "Explicámelo directo, sin chamuyo.",
        accepted: ["explicamelo directo sin chamuyo", "explicamelo sin chamuyo"],
        pauseSeconds: 6,
      },
    ],
    comprehensionChecks: [
      {
        id: "c8-deduce",
        mode: "deduce",
        titleEn: "1. Double-Clitic Stress",
        titleAr: "1. نبرة الضمائر المركبة",
        promptEn: "Where is the accent mark placed on 'traer + me + lo' as a voseo command?",
        promptAr: "أين تُوضع علامة النبرة في الأمر الأرجنتيني 'أحضِره لي' (traer + me + lo)؟",
        options: ["traémelo", "traemélo", "tráemelo"],
        correctIndex: 0,
        feedbackEn: "Stress remains on the verb's '-é': tra-É-me-lo!",
        feedbackAr: "صحيح تماماً: tra-É-me-lo!",
      },
      {
        id: "c8-listen",
        mode: "listen",
        titleEn: "2. Listening Check",
        titleAr: "2. اختبار السمع",
        audioEs: "Mandámela al toque que la revisamos juntos y nos tomamos el palo temprano.",
        promptEn: "What does 'nos tomamos el palo temprano' mean here?",
        promptAr: "ماذا يعني تعبير 'nos tomamos el palo temprano' في هذه الجملة؟",
        options: [
          "Leave / head out early once finished",
          "Stay at work until midnight",
          "Buy wooden souvenirs",
        ],
        correctIndex: 0,
        feedbackEn: "'Tomarse el palo' = take off / head out!",
        feedbackAr: "ممتاز! تعبير شائع بمعنى 'ننطلق/نغادر'.",
      },
      {
        id: "c8-produce",
        mode: "produce",
        titleEn: "3. Active Recall",
        titleAr: "3. الاسترجاع النشط",
        promptEn: "Produce the Argentine double-clitic command: 'Send it (masculine) to me!'",
        promptAr: "اكتب بالأرجنتينية: أرسِله لي! (باستخدام mandar + me + lo)",
        hintEs: "Mand...",
        targetEs: "Mandámelo.",
        accepted: ["mandamelo"],
        feedbackEn: "Clean, effortless C2 Rioplatense!",
        feedbackAr: "إتقان كامل!",
      },
      {
        id: "c8-nuance",
        mode: "nuance",
        titleEn: "4. Humor & Affection",
        titleAr: "4. فهم الدعابة الاجتماعية",
        promptEn: "Your Argentine close friend laughs and says '¡No me cargués!' during playful teasing. What is the tone?",
        promptAr: "صديقك الأرجنتيني يضحك ويقول '¡No me cargués!' أثناء المزاح. ما المقصود؟",
        options: [
          "'Stop teasing/pulling my leg!' in friendly warmth",
          "'Stop carrying my luggage' literally",
          "'Never speak to me again'",
        ],
        correctIndex: 0,
        feedbackEn: "¡Felicitaciones! You completed the full 8-episode interactive track!",
        feedbackAr: "ألف مبروك! أتممت سلسلة البودكاست التفاعلية من A1 إلى C2!",
      },
    ],
  },
];

export function getPodcastEpisode(id: string | undefined | null): PodcastEpisode | null {
  if (!id) return null;
  return PODCAST_EPISODES.find((ep) => ep.id === id) ?? null;
}
