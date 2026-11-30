export type RioplatensePhaseId = "fase-1" | "fase-2" | "fase-3" | "fase-4";

export type RioplatensePhase = {
  id: RioplatensePhaseId;
  fromDay: number;
  toDay: number;
  cefrBand: string;
  titleEs: string;
  titleEn: string;
  titleAr: string;
  goalEn: string;
  goalAr: string;
  accentColor: string;
};

export type RioplatenseDrill = {
  id: string;
  phase: RioplatensePhaseId;
  focusEn: string;
  focusAr: string;
  tagEs: string;
  phraseArEs: string;
  standardEs: string;
  phoneticsHint: string;
  meaningEn: string;
  meaningAr: string;
  cultureNoteEn: string;
  cultureNoteAr: string;
  promptQuestionEn: string;
  promptQuestionAr: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  acceptedTyping: string[];
};

export type RioplatenseDayQuest = {
  day: number;
  phase: RioplatensePhase;
  drill: RioplatenseDrill;
  podcastEpisodeId: string;
  baseXp: number;
};

export type RioplatenseBadge = {
  code: string;
  icon: string;
  titleEn: string;
  titleAr: string;
  conditionEn: string;
  conditionAr: string;
};

export type RioplatenseRank = {
  id: string;
  minXp: number;
  icon: string;
  titleEs: string;
  titleEn: string;
  titleAr: string;
};

export const RIOPLATENSE_PHASES: RioplatensePhase[] = [
  {
    id: "fase-1",
    fromDay: 1,
    toDay: 35,
    cefrBand: "A1–A2",
    titleEs: "Arranque Porteño",
    titleEn: "Porteño Kickoff",
    titleAr: "الانطلاقة الأرجنتينية (بوينس آيرس)",
    goalEn: "Master vos/sos/tenés, sheísmo (/ʃ/ for ll/y), café orders, SUBE & street survival.",
    goalAr: "إتقان ضمير vos وتصريفاته، ونطق ll/y بصوت ش (/ʃ/)، والطلب في المقهى والمواصلات.",
    accentColor: "#0ea5e9",
  },
  {
    id: "fase-2",
    fromDay: 36,
    toDay: 75,
    cefrBand: "B1",
    titleEs: "Calle, Laburo y Mate",
    titleEn: "Street, Work & Mate",
    titleAr: "الشارع والعمل وثقافة المتة",
    goalEn: "Adopt everyday lunfardo (laburar, guita, bondi, piola), imperatives (vení, decime) & mate/asado flow.",
    goalAr: "استخدام المفردات اليومية الأرجنتينية وصيغ الأمر الخاصة بـ vos وطقوس المتة والأسادو.",
    accentColor: "#6366f1",
  },
  {
    id: "fase-3",
    fromDay: 76,
    toDay: 115,
    cefrBand: "B2",
    titleEs: "Chamuyo y Tonada",
    titleEn: "Cadence, Debate & Nuance",
    titleAr: "النبرة الإيطالية-الأرجنتينية والنقاش الحر",
    goalEn: "Handle aspirated -s, Argentine subjunctive/idioms (capaz que, ojalá, re), vesre & spirited debate.",
    goalAr: "إتقان النبرة البورتينية السريعة وتخفيف حرف s والتعبيرات الاصطلاحية في النقاشات.",
    accentColor: "#f97316",
  },
  {
    id: "fase-4",
    fromDay: 116,
    toDay: 150,
    cefrBand: "C1–C2",
    titleEs: "Dominio Rioplatense",
    titleEn: "Rioplatense Mastery",
    titleAr: "إتقان اللهجة الريوبلاتينسية المتقدم",
    goalEn: "Switch effortlessly between formal Río de la Plata discourse and natural Porteño street fluency.",
    goalAr: "التنقل بسلاسة بين الفصحى اللاتينية الراقية وكلام أهل بوينس آيرس الطبيعي بسرعة أصلية.",
    accentColor: "#10b981",
  },
];

export const RIOPLATENSE_RANKS: RioplatenseRank[] = [
  { id: "turista", minXp: 0, icon: "🧳", titleEs: "Turista Curioso", titleEn: "Curious Traveler", titleAr: "مسافر فضولي" },
  { id: "caminante", minXp: 250, icon: "🚇", titleEs: "Caminante de Corrientes", titleEn: "Corrientes Walker", titleAr: "عابر شارع كورينتس" },
  { id: "habitue", minXp: 700, icon: "☕", titleEs: "Habitué de Bodegón", titleEn: "Bodegón Regular", titleAr: "زبون المقهى البورتينيو" },
  { id: "cebador", minXp: 1400, icon: "🧉", titleEs: "Cebador Experto", titleEn: "Master Mate Host", titleAr: "مُعدّ المتة الخبير" },
  { id: "porteno", minXp: 2500, icon: "🏙️", titleEs: "Porteño Honorario", titleEn: "Honorary Porteño", titleAr: "ابن بوينس آيرس الفخري" },
  { id: "rioplatense", minXp: 4000, icon: "🇦🇷", titleEs: "Voz del Río de la Plata", titleEn: "Voice of Río de la Plata", titleAr: "متحدث ريوبلاتينسي متمرّس" },
];

export const RIOPLATENSE_BADGES: RioplatenseBadge[] = [
  { code: "voseo_spark", icon: "⚡", titleEn: "First Voseo", titleAr: "أول استخدام لـ Voseo", conditionEn: "Complete 1 Argentine daily quest", conditionAr: "أكمل مهمة أرجنتينية واحدة" },
  { code: "sheismo_ear", icon: "🎧", titleEn: "Sheísmo Ear", titleAr: "أُذن الشّييسمو (/ʃ/)", conditionEn: "Finish 5 Argentine quests", conditionAr: "أكمل 5 مهام أرجنتينية" },
  { code: "podcast_pilot", icon: "🎙️", titleEn: "Podcast Explorer", titleAr: "مستمع البودكاست", conditionEn: "Master 1 interactive podcast episode", conditionAr: "أتقن حلقة بودكاست تفاعلية" },
  { code: "combo_x3", icon: "🔥", titleEn: "Triple Combo", titleAr: "سلسلة ثلاثية", conditionEn: "Reach a 3-quest combo streak", conditionAr: "حقّق 3 مهام متتالية" },
  { code: "lunfardo_15", icon: "🧉", titleEn: "Mate & Lunfardo", titleAr: "خبير المتة واللونفاردو", conditionEn: "Complete 15 Argentine quests", conditionAr: "أكمل 15 مهمة أرجنتينية" },
  { code: "halfway_75", icon: "🧭", titleEn: "Halfway in BA", titleAr: "منتصف الرحلة (75 يومًا)", conditionEn: "Reach Day 75 or finish 35 quests", conditionAr: "الوصول لليوم 75 أو إتمام 35 مهمة" },
  { code: "podcast_master", icon: "🏆", titleEn: "Bilingual Thinker", titleAr: "مفكّر ثنائي اللغة", conditionEn: "Master 6 podcast episodes", conditionAr: "أتقن 6 حلقات بودكاست" },
  { code: "rioplatense_pro", icon: "🇦🇷", titleEn: "Porteño Honorario", titleAr: "بورتينيو فخري", conditionEn: "Earn 2,500+ Plan XP", conditionAr: "اجمع 2500+ نقطة خبرة في الخطة" },
];

export const RIOPLATENSE_DRILLS: RioplatenseDrill[] = [
  // Phase 1: A1-A2 Arranque Porteño
  {
    id: "voseo-ser",
    phase: "fase-1",
    focusEn: "Voseo with 'ser': vos sos",
    focusAr: "استبدال tú eres بـ vos sos",
    tagEs: "Voseo básico",
    phraseArEs: "Che, ¿vos de dónde sos?",
    standardEs: "Oye, ¿tú de dónde eres?",
    phoneticsHint: "[tʃe | bos de ˈdonde sos]",
    meaningEn: "Hey, where are you from?",
    meaningAr: "يا صاح، من أين أنت؟",
    cultureNoteEn: "In Argentina, 'tú' is replaced by 'vos' in almost every family, friendly, and daily situation.",
    cultureNoteAr: "في الأرجنتين يُستبدل الضمير tú بـ vos في كل المواقف اليومية تقريباً مع الأهل والأصدقاء والشارع.",
    promptQuestionEn: "How do Argentinians ask 'Where are you from?' naturally?",
    promptQuestionAr: "كيف يسأل الأرجنتيني بشكل طبيعي: من أين أنت؟",
    options: ["¿Vos de dónde sos?", "¿Vos de dónde eres?", "¿Tú de dónde sos?"],
    correctIndex: 0,
    acceptedTyping: ["vos de donde sos", "che vos de donde sos", "de donde sos"],
  },
  {
    id: "sheismo-calle",
    phase: "fase-1",
    focusEn: "Sheísmo: ll / y → 'sh' (/ʃ/)",
    focusAr: "نطق حرفي ll و y مثل صوت ش (/ʃ/)",
    tagEs: "Fonética /ʃ/",
    phraseArEs: "Yo me llamo Layla y vivo en esta calle.",
    standardEs: "Yo me llamo Layla y vivo en esta calle (pronunciado con /ʝ/).",
    phoneticsHint: "[ʃo me ˈʃamo ... i ˈβiβo en ˈesta ˈkaʃe]",
    meaningEn: "My name is Layla and I live on this street.",
    meaningAr: "اسمي ليلى وأعيش في هذا الشارع.",
    cultureNoteEn: "In Buenos Aires, 'yo', 'llamo', 'lluvia', and 'calle' all sound with a soft English 'sh' (/ʃ/).",
    cultureNoteAr: "في بوينس آيرس تُنطق yo و llamo و calle بصوت (ش) واضح ومميز.",
    promptQuestionEn: "In Buenos Aires phonetics, how is 'calle' pronounced?",
    promptQuestionAr: "في نطق بوينس آيرس، كيف تُلفظ كلمة calle (شارع)؟",
    options: ["ka-she (بصوت ش)", "ka-le (بصوت ل)", "ka-je (بصوت خ)"],
    correctIndex: 0,
    acceptedTyping: ["kashe", "ka-she", "sh", "ش"],
  },
  {
    id: "voseo-tener-querer",
    phase: "fase-1",
    focusEn: "Present Voseo has NO stem change: tenés / querés",
    focusAr: "تصريف vos لا يغيّر جذر الفعل: tenés / querés",
    tagEs: "Voseo regular",
    phraseArEs: "¿Querés un cortado o tenés apuro?",
    standardEs: "¿Quieres un cortado o tienes prisa?",
    phoneticsHint: "[keˈɾes un koɾˈtaðo o teˈnes aˈpuɾo]",
    meaningEn: "Do you want an espresso with a splash of milk, or are you in a rush?",
    meaningAr: "هل تريد قهوة كورتادو أم أنك مستعجل؟",
    cultureNoteEn: "Good news: verbs like tener/querer/poder keep their stem ('tenés, querés, podés') — easier than tú!",
    cultureNoteAr: "خبر سار: أفعال مثل tener و querer لا يتغير أصلها مع vos فتصبح أسهل من الصيغة الأوروبية: tenés / querés / podés!",
    promptQuestionEn: "Convert 'Tú puedes y quieres' into Argentine voseo:",
    promptQuestionAr: "حوّل 'Tú puedes y quieres' إلى الأرجنتينية:",
    options: ["Vos podés y querés", "Vos puedes y quieres", "Vos podís y querís"],
    correctIndex: 0,
    acceptedTyping: ["vos podes y queres", "podes y queres"],
  },
  {
    id: "cafe-medialuna",
    phase: "fase-1",
    focusEn: "Porteño Café Order & 'Dale'",
    focusAr: "طلب الفطور البورتينيو وكلمة Dale",
    tagEs: "Café Porteño",
    phraseArEs: "Me das un café con leche y dos medialunas, porfa. — ¡Dale!",
    standardEs: "¿Me pones un café con leche y dos cruasanes, por favor? — ¡Vale!",
    phoneticsHint: "[me das un kaˈfe kon ˈletʃe i dos meðjaˈlunas | ˈdale]",
    meaningEn: "Give me a café con leche and two medialunas, please. — Sure thing!",
    meaningAr: "أعطني قهوة بالحليب واثنين ميديالونا من فضلك. — تمام/حاضر!",
    cultureNoteEn: "'Vale' (Spain) becomes '¡Dale!' in Argentina, and croissants are 'medialunas' (de manteca or de grasa).",
    cultureNoteAr: "كلمة Vale الإسبانية تصبح ¡Dale! في الأرجنتين، والكرواسان الصغير يُسمى medialuna.",
    promptQuestionEn: "What does an Argentinian say instead of Spain's '¡Vale!'?",
    promptQuestionAr: "ماذا يقول الأرجنتيني بدلاً من '¡Vale!' الإسبانية للموافقة؟",
    options: ["¡Dale!", "¡Venga!", "¡Anda ya!"],
    correctIndex: 0,
    acceptedTyping: ["dale", "¡dale!"],
  },
  {
    id: "todo-bien-como-andas",
    phase: "fase-1",
    focusEn: "Natural Greeting: ¿Cómo andás? / Todo bien",
    focusAr: "التحية اليومية الأرجنتينية: ¿Cómo andás?",
    tagEs: "Saludos",
    phraseArEs: "¿Qué hacés, che? ¿Cómo andás? — Todo tranqui, por suerte.",
    standardEs: "¿Qué tal? ¿Cómo estás? — Todo bien, por suerte.",
    phoneticsHint: "[ke aˈses tʃe | ˈkomo anˈdas]",
    meaningEn: "How's it going, mate? — All chill, thankfully.",
    meaningAr: "ماذا تفعل يا صاح؟ كيف حالك؟ — كله تمام وهادئ والحمد لله.",
    cultureNoteEn: "'¿Qué hacés?' means 'How are you doing?' rather than 'What are you doing?' when greeting a friend.",
    cultureNoteAr: "عبارة ¿Qué hacés? في التحية تعني 'أهلاً، كيف الحال؟' وليس بالضرورة سؤالاً حرفياً عمّا تفعله.",
    promptQuestionEn: "Which greeting sounds 100% Buenos Aires?",
    promptQuestionAr: "أي تحية تبدو أرجنتينية بحتة؟",
    options: ["¿Qué hacés, che? ¿Cómo andás?", "¿Qué tal tío? ¿Cómo estás?", "¿Qué onda güey?"],
    correctIndex: 0,
    acceptedTyping: ["como andas", "que haces che", "che como andas"],
  },
  {
    id: "subte-bondi-sube",
    phase: "fase-1",
    focusEn: "Getting Around: Subte, Bondi & SUBE",
    focusAr: "التنقل في بوينس آيرس: Subte و Bondi وبطاقة SUBE",
    tagEs: "Transporte",
    phraseArEs: "Tomate el bondi hasta el Subte B y pagá con la SUBE.",
    standardEs: "Coge el autobús hasta el metro B y paga con la tarjeta.",
    phoneticsHint: "[toˈmate el ˈbondi ˈasta el ˈsuβte βe]",
    meaningEn: "Take the bus to Metro Line B and pay with your SUBE card.",
    meaningAr: "اركب الباص حتى مترو الخط B وادفع ببطاقة SUBE.",
    cultureNoteEn: "Avoid Spain's verb 'coger' in Argentina (it has a vulgar slang meaning!); always use 'tomar' or 'agarrar' for transport!",
    cultureNoteAr: "تنبيه ثقافي مهم: تجنّب فعل coger في الأرجنتين للمواصلات لأن له معنى نابياً عامياً؛ استخدم دائمًا tomar أو agarrar!",
    promptQuestionEn: "Which verb MUST you use for 'take the bus' in Argentina?",
    promptQuestionAr: "أي فعل يجب استخدامه لـ 'يركب الباص' في الأرجنتين (وتجنب الخطأ الشائع)؟",
    options: ["Tomar / agarrar el bondi", "Coger el autobús", "Pillar el metro"],
    correctIndex: 0,
    acceptedTyping: ["tomar el bondi", "tomate el bondi", "agarrar el bondi", "tomar"],
  },

  // Phase 2: B1 Calle, Laburo y Mate
  {
    id: "imperativo-voseo",
    phase: "fase-2",
    focusEn: "Voseo Imperative: vení, decime, sentate",
    focusAr: "فعل الأمر مع vos: vení / decime / sentate",
    tagEs: "Imperativo",
    phraseArEs: "Vení, sentate acá y decime la posta.",
    standardEs: "Ven, siéntate aquí y dime la verdad.",
    phoneticsHint: "[beˈni | senˈtate aˈka i deˈsime la ˈposta]",
    meaningEn: "Come here, sit down and tell me the real deal.",
    meaningAr: "تعالَ، اجلس هنا وأخبرني بالحقيقة الصافية.",
    cultureNoteEn: "Drop the final -d/-r and stress the final vowel: venir → vení, decir → decime, sentarse → sentate!",
    cultureNoteAr: "صيغة الأمر الأرجنتينية سهلة وموسيقية: نحذف -r الأخيرة ونشدّد المقطع الأخير: venir ← vení، decir ← decime.",
    promptQuestionEn: "How do you say 'Tell me' (decirme) to a friend in Argentina?",
    promptQuestionAr: "كيف تقول لصديق في الأرجنتين: 'أخبرني'؟",
    options: ["Decime", "Dime", "Decídme"],
    correctIndex: 0,
    acceptedTyping: ["decime"],
  },
  {
    id: "mate-ritual",
    phase: "fase-2",
    focusEn: "The Mate Code: cebar, bombilla, gracias",
    focusAr: "قانون شرب المتة: لا تقل شكراً إلا عند التوقف!",
    tagEs: "Cultura Mate",
    phraseArEs: "Estoy cebando mates amargos; no muevas la bombilla.",
    standardEs: "Estoy preparando mate sin azúcar; no muevas la pajita metálica.",
    phoneticsHint: "[esˈtoj seˈβando ˈmates aˈmarɣos]",
    meaningEn: "I'm pouring unsweetened mate; don't stir the metal straw.",
    meaningAr: "أنا أصبّ المتة السادة؛ لا تحرّك المصاصة المعدنية.",
    cultureNoteEn: "Crucial rule: only say '¡Gracias!' when you do NOT want another round of mate.",
    cultureNoteAr: "قاعدة ذهبية في الأرجنتين: لا تقل ¡Gracias! لصاحب المتة إلا إذا اكتفيت ولا تريد دوراً جديداً!",
    promptQuestionEn: "When drinking mate in a circle, what does saying 'Gracias' signal?",
    promptQuestionAr: "أثناء شرب المتة في جلسة أرجنتينية، ماذا يعني قولك 'Gracias'؟",
    options: ["I'm full, no more rounds for me", "Please pour me another one fast", "Can you add more sugar?"],
    correctIndex: 0,
    acceptedTyping: ["no quiero mas", "enough", "stop", "لا اريد المزيد"],
  },
  {
    id: "lunfardo-laburar-guita",
    phase: "fase-2",
    focusEn: "Everyday Lunfardo: laburar, guita, fiaca",
    focusAr: "مفردات لونفاردو اليومية: العمل والمال والكسل",
    tagEs: "Lunfardo",
    phraseArEs: "Hoy tengo que laburar para juntar guita, aunque me dé fiaca.",
    standardEs: "Hoy tengo que trabajar para ganar dinero, aunque me dé pereza.",
    phoneticsHint: "[oj ˈteŋgo ke laβuˈɾar ˈpaɾa xunˈtar ˈɣita]",
    meaningEn: "Today I have to work to save money, even if I feel lazy.",
    meaningAr: "اليوم يجب أن أعمل لأجمع المال، رغم أنني أشعر بالكسل.",
    cultureNoteEn: "'Laburar' comes from Italian 'lavorare'; 'guita' means money/cash; 'fiaca' means laziness.",
    cultureNoteAr: "كلمة laburar من أصل إيطالي (العمل)، و guita تعني المال، و fiaca تعني الكسل.",
    promptQuestionEn: "If someone says 'Qué fiaca ir a laburar hoy', what do they mean?",
    promptQuestionAr: "إذا قال أرجنتيني 'Qué fiaca ir a laburar hoy'، فما المقصود؟",
    options: ["Too lazy to go to work today", "Excited to travel today", "Hungry for dinner right now"],
    correctIndex: 0,
    acceptedTyping: ["pereza trabajar", "lazy work", "كسل عمل"],
  },
  {
    id: "re-piola-copado",
    phase: "fase-2",
    focusEn: "Intensifier 're' + piola / copado",
    focusAr: "أداة التوكيد الأرجنتينية re مع piola و copado",
    tagEs: "Expresiones",
    phraseArEs: "Tu amiga es re piola y el plan quedó re copado.",
    standardEs: "Tu amiga es muy maja y el plan quedó muy guay.",
    phoneticsHint: "[tu aˈmiɣa ez re ˈpjola]",
    meaningEn: "Your friend is super cool and the plan turned out awesome.",
    meaningAr: "صديقتك لطيفة جداً والخطة طلعت رائعة للغاية.",
    cultureNoteEn: "'Re' (or 'recontra') goes before adjectives, adverbs, and even verbs: 're quiero ir'.",
    cultureNoteAr: "كلمة re (أو recontra) تُستخدم قبل الصفات والأفعال لتقويتها بمعنى 'جداً/تماماً'.",
    promptQuestionEn: "How do Argentinians boost adjectives like Spain's 'muy/súper'?",
    promptQuestionAr: "ما الكلمة الأرجنتينية المختصرة الشائعة لتقوية الصفات بمعنى 'جداً'؟",
    options: ["re (p. ej. re piola)", "fetén", "guay"],
    correctIndex: 0,
    acceptedTyping: ["re", "recontra", "re piola"],
  },
  {
    id: "asado-sobremesa",
    phase: "fase-2",
    focusEn: "Weekend Asado & 'Un aplauso para el asador'",
    focusAr: "عشاء الأسادو وطقس التصفيق للطاهي",
    tagEs: "Gastronomía",
    phraseArEs: "¡Tremendo asado! Un aplauso para el asador.",
    standardEs: "¡Qué barbacoa tan buena! Felicidades al cocinero.",
    phoneticsHint: "[tɾeˈmendo aˈsaðo | un aˈplawso]",
    meaningEn: "Incredible BBQ! A round of applause for the grill master.",
    meaningAr: "شواء خرافي! تحية وتصفيق لبطل الشواء.",
    cultureNoteEn: "Saying 'Un aplauso para el asador' after eating makes everyone clap at the table — instant local warmth!",
    cultureNoteAr: "قول 'Un aplauso para el asador' بعد الطعام يجعل الجميع يصفّق على الطاولة بروح مرحة أرجنتينية.",
    promptQuestionEn: "What phrase makes an entire Argentine Sunday table burst into applause?",
    promptQuestionAr: "أي عبارة تجعل مائدة الأحد الأرجنتينية كلها تصفّق؟",
    options: ["¡Un aplauso para el asador!", "¡La cuenta, por favor!", "¡Buen provecho, camarero!"],
    correctIndex: 0,
    acceptedTyping: ["un aplauso para el asador", "aplauso para el asador"],
  },

  // Phase 3: B2 Chamuyo, Tonada y Debate
  {
    id: "aspiracion-ese",
    phase: "fase-3",
    focusEn: "Aspirated -s in natural speech",
    focusAr: "تخفيف صوت s في نهاية المقاطع في الكلام السريع",
    tagEs: "Ritmo B2",
    phraseArEs: "Nos vemos a las dos; ¡no te pongas nervioso!",
    standardEs: "Nos vemos a las dos (en habla rápida porteña: noh vemoh a lah doh).",
    phoneticsHint: "[noh ˈβemoh a lah ðoh]",
    meaningEn: "See you at two; don't get nervous!",
    meaningAr: "أراك الساعة الثانية؛ لا تتوتر!",
    cultureNoteEn: "In natural Rioplatense speed, syllable-final /s/ softens into a gentle 'h' breath before consonants.",
    cultureNoteAr: "في الكلام الأرجنتيني السريع، يتحوّل حرف s في آخر المقطع غالباً إلى همسة خفيفة تشبه الهاء (h).",
    promptQuestionEn: "How do Porteños naturally pronounce 'las dos' at normal conversation pace?",
    promptQuestionAr: "كيف ينطق أهالي بوينس آيرس 'las dos' بسرعة الكلام الطبيعي؟",
    options: ["lah doh (تخفيف s)", "laz doz (ث الإسبانية)", "las dosis"],
    correctIndex: 0,
    acceptedTyping: ["lah doh", "las dos", "aspiracion"],
  },
  {
    id: "capaz-que-subjuntivo",
    phase: "fase-3",
    focusEn: "'Capaz que' + Indicative/Subjunctive",
    focusAr: "استخدام 'Capaz que' بمعنى ربما/احتمال",
    tagEs: "Gramática viva",
    phraseArEs: "Capaz que llueva a la tarde, así que llevate piloto.",
    standardEs: "Quizás llueva por la tarde, así que llévate chubasquero.",
    phoneticsHint: "[kaˈpah ke ˈʃueβa a la ˈtarðe]",
    meaningEn: "It might rain this afternoon, so take a raincoat.",
    meaningAr: "احتمال تمطر بعد الظهر، فخذ معطف المطر معك.",
    cultureNoteEn: "Instead of 'quizás' or 'a lo mejor', Argentinians overwhelmingly say 'capaz' or 'capaz que' for 'maybe'.",
    cultureNoteAr: "بدلاً من quizás أو a lo mejor، يفضّل الأرجنتينيون عبارة capaz / capaz que للتعبير عن الاحتمال.",
    promptQuestionEn: "What is the go-to Argentine phrase for 'Maybe / Probably'?",
    promptQuestionAr: "ما التعبير الأرجنتيني الأشهر لـ 'ربما'؟",
    options: ["Capaz que...", "Acaso por ventura...", "Por si las moscas quizás..."],
    correctIndex: 0,
    acceptedTyping: ["capaz", "capaz que"],
  },
  {
    id: "vesre-porteño",
    phase: "fase-3",
    focusEn: "Vesre (reversed syllables): feca, gotán, garpar",
    focusAr: "أسلوب vesre (قلب المقاطع): feca / garpar",
    tagEs: "Vesre",
    phraseArEs: "Tomamos un feca al paso y después garpo yo.",
    standardEs: "Tomamos un café rápido y después pago yo.",
    phoneticsHint: "[toˈmamoh un ˈfeka al ˈpaso i ðehˈpweh ˈɣarpo ʃo]",
    meaningEn: "Let's grab a quick coffee and I'll pay afterwards.",
    meaningAr: "لنأخذ قهوة سريعة وبعدها أنا أدفع.",
    cultureNoteEn: "'Vesre' is 'revés' reversed: café → feca, pagar → garpar, tango → gotán, hotel → telo.",
    cultureNoteAr: "الـ Vesre يعني قلب مقاطع الكلمة مثل كلمة revés نفسها: café ← feca و pagar ← garpar.",
    promptQuestionEn: "In Rioplatense vesre, what does 'tomar un feca' mean?",
    promptQuestionAr: "في أسلوب vesre الأرجنتيني، ماذا يعني 'tomar un feca'؟",
    options: ["Have a coffee (café)", "Go to a party (fiesta)", "Catch a taxi (remís)"],
    correctIndex: 0,
    acceptedTyping: ["cafe", "coffee", "قهوة"],
  },
  {
    id: "bancar-chamuyar",
    phase: "fase-3",
    focusEn: "Core Verbs: bancar, chamuyar, flashear",
    focusAr: "أفعال أرجنتينية محورية: bancar و chamuyar",
    tagEs: "Verbos BA",
    phraseArEs: "Bancame cinco minutos que no te estoy chamuyando.",
    standardEs: "Espérame cinco minutos que no te estoy mintiendo / adulando.",
    phoneticsHint: "[baŋˈkame ˈsiŋko miˈnutos]",
    meaningEn: "Wait/back me up for five minutes, I'm not sweet-talking or bluffing you.",
    meaningAr: "انتظرني/ادعمني 5 دقائق، أنا لا أراوغك بالكلام.",
    cultureNoteEn: "'Bancar' means to support, tolerate, OR wait ('bancame un toque' = hold on a sec!).",
    cultureNoteAr: "الفعل bancar متعدد الاستخدامات: يدعم أو يتحمل أو 'انتظرني قليلاً' (bancame un toque).",
    promptQuestionEn: "If your Argentine coworker says 'Bancame un toque', what do they want?",
    promptQuestionAr: "إذا قال زميلك الأرجنتيني 'Bancame un toque'، فماذا يطلب؟",
    options: ["Wait a second for me", "Send me a bank transfer", "Close the door please"],
    correctIndex: 0,
    acceptedTyping: ["esperame", "wait a second", "انتظرني"],
  },

  // Phase 4: C1-C2 Dominio Rioplatense
  {
    id: "voseo-subjuntivo-pro",
    phase: "fase-4",
    focusEn: "Subtle C1 Voseo Subjunctive & Emphasis",
    focusAr: "تمييز نبرة الإلحاح والرجاء في صيغة Voseo المتقدمة",
    tagEs: "Estilo C1",
    phraseArEs: "No me digas que te olvidaste; haceme el favor de chequearlo ya.",
    standardEs: "No me digas que lo olvidaste; hazme el favor de comprobarlo ahora.",
    phoneticsHint: "[no me ˈðiɣah ke te olβiˈðahte]",
    meaningEn: "Don't tell me you forgot; do me a favor and check it right now.",
    meaningAr: "لا تقل لي إنك نسيت؛ اعمل معروفاً وتأكد من الأمر فوراً.",
    cultureNoteEn: "In Rioplatense speech, negative commands usually stay standard ('no digas / no vengas'), while stressed 'no digás' adds sharp rhetorical punch.",
    cultureNoteAr: "في النهي المنفي الأرجنتيني غالباً يُستخدم التصريف القياسي (no me digas)، بينما تشديد المقطع الأخير يعطي حدة تعبيرية قوية.",
    promptQuestionEn: "How do C1 speakers smoothly form 'do me a favor and check it' in Buenos Aires?",
    promptQuestionAr: "كيف تصيغ عبارة 'اعمل لي معروفاً وتأكد منه' بأسلوب أرجنتيني متقن؟",
    options: ["Haceme el favor de chequearlo", "Hazme el favor de chequearlo", "Hacísme el favor de mirarlo"],
    correctIndex: 0,
    acceptedTyping: ["haceme el favor de chequearlo", "haceme el favor"],
  },
  {
    id: "modismos-c2",
    phase: "fase-4",
    focusEn: "Idiomatic C2: hacerse cargo / quedarse de diez / posta",
    focusAr: "تعبيرات اصطلاحية متقدمة: hacerse cargo / quedar de diez",
    tagEs: "C2 Modismos",
    phraseArEs: "Hacete cargo de lo que dijiste, pero igual quedó de diez la charla.",
    standardEs: "Asume la responsabilidad de lo que dijiste, aunque la charla salió genial.",
    phoneticsHint: "[aˈsete ˈkarɣo de lo ke ðiˈxihte]",
    meaningEn: "Own up to what you said — though either way, the talk went wonderfully.",
    meaningAr: "تحمّل مسؤولية كلامك، لكن على كل حال المحادثة كانت ممتازة للغاية.",
    cultureNoteEn: "'Quedar de diez' (scored 10/10 in Argentine grading) = top-notch; 'hacerse cargo' = own up / take responsibility.",
    cultureNoteAr: "'De diez' يشير للدرجة النهائية 10/10 أي ممتاز تماماً، و hacerse cargo تعني تحمّل المسؤولية.",
    promptQuestionEn: "What does '¡Salió de diez!' mean in Argentine Spanish?",
    promptQuestionAr: "ماذا تعني عبارة '¡Salió de diez!' باللهجة الأرجنتينية؟",
    options: ["It turned out 10/10 — awesome!", "Ten people left the room", "We leave at ten o'clock"],
    correctIndex: 0,
    acceptedTyping: ["salio perfecto", "10/10", "awesome", "ممتاز"],
  },
  {
    id: "voseo-preterito-cortesia",
    phase: "fase-4",
    focusEn: "Nuanced Preterite & Mitigated Softeners",
    focusAr: "أدوات التلطيف والحوار المهذب في بيئة العمل البورتينيو",
    tagEs: "Pragmática C2",
    phraseArEs: "Che, disculpá que te joda, ¿viste si mandaron el informe?",
    standardEs: "Perdona que te moleste, ¿has visto si enviaron el informe?",
    phoneticsHint: "[tʃe ðiskulˈpa ke te ˈxoða]",
    meaningEn: "Hey, sorry to bother you — did you happen to see if they sent the report?",
    meaningAr: "يا صديقي، اعذرني على الإزعاج، هل لاحظت إن أرسلوا التقرير؟",
    cultureNoteEn: "'¿Viste?' acts as a conversational check-in ('you know? / right?'), softening requests even in office Spanish.",
    cultureNoteAr: "كلمة ¿Viste? تُستخدم لربط المستمع وإضفاء دفء وتلطيف على الحوار حتى في بيئات العمل.",
    promptQuestionEn: "How does '¿viste?' work at the end or middle of an Argentine sentence?",
    promptQuestionAr: "ما وظيفة كلمة '¿viste?' في وسط أو نهاية الجملة الأرجنتينية؟",
    options: ["Conversational check-in ('you know? / did you see?')", "Always literal past tense of clothing", "Formal legal signature"],
    correctIndex: 0,
    acceptedTyping: ["you know", "check in", "هل رأيت"],
  },
];

export const PHASE_PODCAST_EPISODES: Record<RioplatensePhaseId, string[]> = {
  "fase-1": ["ep-01-voseo-cafe", "ep-02-sheismo-subte"],
  "fase-2": ["ep-03-mate-imperativos", "ep-04-lunfardo-laburo"],
  "fase-3": ["ep-05-vesre-tonada", "ep-06-debate-asado"],
  "fase-4": ["ep-07-literatura-calle", "ep-08-maestria-rioplatense"],
};

export function getRioplatensePhase(day: number): RioplatensePhase {
  const clamped = Math.max(1, Math.min(150, Math.round(day)));
  return RIOPLATENSE_PHASES.find((p) => clamped >= p.fromDay && clamped <= p.toDay) ?? RIOPLATENSE_PHASES[0];
}

export function getRioplatenseDay(day: number): RioplatenseDayQuest {
  const safeDay = Math.max(1, Math.min(150, Math.round(day)));
  const phase = getRioplatensePhase(safeDay);
  const pool = RIOPLATENSE_DRILLS.filter((d) => d.phase === phase.id);
  const drill = pool[(safeDay - phase.fromDay) % pool.length] ?? RIOPLATENSE_DRILLS[0];
  const epIds = PHASE_PODCAST_EPISODES[phase.id];
  const podcastEpisodeId = epIds[Math.floor((safeDay - phase.fromDay) / 5) % epIds.length] ?? "ep-01-voseo-cafe";
  return {
    day: safeDay,
    phase,
    drill,
    podcastEpisodeId,
    baseXp: phase.id === "fase-1" ? 30 : phase.id === "fase-2" ? 40 : phase.id === "fase-3" ? 50 : 60,
  };
}

export function comboMultiplier(combo: number): number {
  if (combo >= 7) return 2.0;
  if (combo >= 4) return 1.5;
  if (combo >= 2) return 1.25;
  return 1.0;
}

export function rankForXp(xp: number): { current: RioplatenseRank; next: RioplatenseRank | null; pct: number } {
  let current = RIOPLATENSE_RANKS[0];
  for (const rank of RIOPLATENSE_RANKS) {
    if (xp >= rank.minXp) current = rank;
  }
  const idx = RIOPLATENSE_RANKS.findIndex((r) => r.id === current.id);
  const next = idx >= 0 && idx < RIOPLATENSE_RANKS.length - 1 ? RIOPLATENSE_RANKS[idx + 1] : null;
  if (!next) return { current, next: null, pct: 100 };
  const span = Math.max(1, next.minXp - current.minXp);
  const pct = Math.max(0, Math.min(100, Math.round(((xp - current.minXp) / span) * 100)));
  return { current, next, pct };
}

export function computeEarnedBadges(params: {
  completedQuests: number[];
  masteredPodcasts: string[];
  combo: number;
  planXp: number;
  maxDayReached: number;
}): RioplatenseBadge[] {
  const earned: RioplatenseBadge[] = [];
  const qCount = params.completedQuests.length;
  const pCount = params.masteredPodcasts.length;

  if (qCount >= 1) earned.push(RIOPLATENSE_BADGES[0]);
  if (qCount >= 5) earned.push(RIOPLATENSE_BADGES[1]);
  if (pCount >= 1) earned.push(RIOPLATENSE_BADGES[2]);
  if (params.combo >= 3) earned.push(RIOPLATENSE_BADGES[3]);
  if (qCount >= 15) earned.push(RIOPLATENSE_BADGES[4]);
  if (params.maxDayReached >= 75 || qCount >= 35) earned.push(RIOPLATENSE_BADGES[5]);
  if (pCount >= 6) earned.push(RIOPLATENSE_BADGES[6]);
  if (params.planXp >= 2500) earned.push(RIOPLATENSE_BADGES[7]);

  return earned;
}
