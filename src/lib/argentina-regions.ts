export type ArgentinaRegionId =
  | "buenos-aires"
  | "pampa-cordoba"
  | "noroeste"
  | "litoral"
  | "cuyo"
  | "patagonia";

export type ArgentinaRegion = {
  id: ArgentinaRegionId;
  color: string;
  badge: string;
  mapX: number;
  mapY: number;
  nameEs: string;
  nameEn: string;
  nameAr: string;
  provincesEn: string;
  provincesAr: string;
  vibeEn: string;
  vibeAr: string;
  clothing: {
    titleEn: string;
    titleAr: string;
    itemsEn: string[];
    itemsAr: string[];
  };
  food: {
    titleEn: string;
    titleAr: string;
    dishes: { nameEs: string; descEn: string; descAr: string }[];
  };
  landmarks: {
    nameEs: string;
    noteEn: string;
    noteAr: string;
  }[];
  localPhrase: {
    es: string;
    en: string;
    ar: string;
  };
  quiz: {
    questionEn: string;
    questionAr: string;
    options: [string, string, string];
    correctIndex: 0 | 1 | 2;
  };
};

export const ARGENTINA_REGIONS: ArgentinaRegion[] = [
  {
    id: "noroeste",
    color: "#f97316",
    badge: "⛰️ Andes Norte",
    mapX: 39,
    mapY: 18,
    nameEs: "Noroeste Argentino (NOA)",
    nameEn: "Northwest (Salta, Jujuy & Tucumán)",
    nameAr: "الشمال الغربي الأرجنتيني (سالتا وخوخوي وتوكومان)",
    provincesEn: "Jujuy · Salta · Tucumán · Catamarca",
    provincesAr: "خوخوي · سالتا · توكومان · كاتاماركا",
    vibeEn: "Rainbow Andean canyons, pre-Columbian textiles, folk peñas and soulful zamba guitar music.",
    vibeAr: "جبال الألوان السبعة في الأنديز، المنسوجات التراثية، السهرات الفلكلورية وموسيقى الزمبا الأرجنتينية.",
    clothing: {
      titleEn: "Andean Striped Poncho & Wide-Brimmed Hat",
      titleAr: "البونشو الأنديزي الملوّن والقبعة العريضة",
      itemsEn: [
        "Bright hand-woven wool poncho & aguayo textile shawl",
        "Gaucho salteño red poncho with black guard stripes (Salta)",
        "Wide felt Andean hat & woven leather sandals",
      ],
      itemsAr: [
        "بونشو صوفي منسوج يدوياً وشال Aguayo بألوان الأنديز",
        "البونشو الأحمر الشهير لفرسان سالتا بشريطه الأسود التراثي",
        "قبعة اللباد الواسعة للحماية من شمس المرتفعات",
      ],
    },
    food: {
      titleEn: "Andean Corn & Northern Empanadas",
      titleAr: "مطبخ الذرة الأنديزي والإمباناداس الشمالية",
      dishes: [
        { nameEs: "Empanadas Salteñas", descEn: "Juicy baked beef-and-potato pastries with cumin", descAr: "فطائر مخبوزة بحشوة اللحم المتبّل والبطاطا والكمون" },
        { nameEs: "Humita en chala", descEn: "Sweet mashed corn wrapped & steamed in corn husks", descAr: "ذرة طازجة مهروسة بالجبن والتوابل مطهوة في ورق الذرة" },
        { nameEs: "Locro norteño", descEn: "Hearty slow-simmered pumpkin, white corn & bean stew", descAr: "يخنة تقليدية دافئة باليقطين والذرة البيضاء" },
      ],
    },
    landmarks: [
      { nameEs: "Cerro de los Siete Colores (Purmamarca)", noteEn: "Multi-colored mineral mountains at 2,300m altitude", noteAr: "جبل الألوان السبعة الساحر في خوخوي" },
      { nameEs: "Salinas Grandes", noteEn: "Mirror-like white salt flats stretching to the horizon", noteAr: "سهول الملح البيضاء الشاسعة كالمرآة" },
      { nameEs: "Cafayate & Quebrada de las Conchas", noteEn: "Red sandstone canyons in Salta", noteAr: "وديان الصخور الحمراء العملاقة في سالتا" },
    ],
    localPhrase: {
      es: "¡Qué hermoso paisaje en Purmamarca! Vamos a comer unas empanadas salteñas.",
      en: "What a gorgeous landscape in Purmamarca! Let's eat some Salta empanadas.",
      ar: "يا له من منظر خلاب في بورماماركا! لنأكل إمباناداس سالتا.",
    },
    quiz: {
      questionEn: "Which iconic rainbow mountain landmark belongs to Jujuy (NOA)?",
      questionAr: "أي معلم شهير يشتهر بألوانه السبعة في منطقة الشمال الغربي (خوخوي)؟",
      options: ["Cerro de los Siete Colores", "Glaciar Perito Moreno", "Caminito de La Boca"],
      correctIndex: 0,
    },
  },
  {
    id: "litoral",
    color: "#10b981",
    badge: "🌴 Selva & Ríos",
    mapX: 77,
    mapY: 20,
    nameEs: "El Litoral y Noreste (NEA)",
    nameEn: "Northeast & Jungle Rivers (Iguazú)",
    nameAr: "الشمال الشرقي والغابات والأنهار (إيغواسو)",
    provincesEn: "Misiones · Corrientes · Entre Ríos · Chaco",
    provincesAr: "ميسيونيس · كورينتس · إنتري ريوس · تشاكو",
    vibeEn: "Red jungle earth, roaring Iguazú Falls, yerba mate plantations and cold herbal tereré.",
    vibeAr: "تربة الغابة الحمراء، شلالات إيغواسو المهيبة، مزارع المتة ومشروب التيريري البارد.",
    clothing: {
      titleEn: "Chamamé Folk Attire & Breathable Linen",
      titleAr: "ملابس فلكلور التشاماميه والقطن الخفيف للرطوبة",
      itemsEn: [
        "White guayabera / linen shirt with neck neckerchief (pañuelo)",
        "Chamamé floral wide dresses & woven straw hats",
        "Alpargatas (canvas espadrilles) for warm river weather",
      ],
      itemsAr: [
        "قمصان كتان بيضاء خفيفة مع منديل عنق تراثي",
        "فساتين رقص التشاماميه المزهرة وقبعات القش",
        "أحذية الألبارغاتاس القماشية الخفيفة المناسبة للطقس الدافئ",
      ],
    },
    food: {
      titleEn: "Cassava Bread, River Fish & Cold Tereré",
      titleAr: "خبز التشيبّا وأسماك النهر والتيريري البارد",
      dishes: [
        { nameEs: "Chipá", descEn: "Warm chewy cassava-flour & cheese bread rings", descAr: "فطائر الجبن الدافئة بدقيق الكاسافا (من تراث الغواراني)" },
        { nameEs: "Tereré", descEn: "Iced herbal mate poured with cold citrus juice", descAr: "متة باردة تُحضّر بماء مثلج أو عصير الليمون في الصيف" },
        { nameEs: "Dorado / Pacú a la parrilla", descEn: "Fresh Paraná river fish grilled with lemon", descAr: "أسماك نهر بارانا المشوية الطازجة بالليمون" },
      ],
    },
    landmarks: [
      { nameEs: "Cataratas del Iguazú", noteEn: "275 thundering jungle waterfalls (UNESCO Wonder)", noteAr: "شلالات إيغواسو العملاقة (إحدى عجائب الطبيعة السبع)" },
      { nameEs: "Esteros del Iberá", noteEn: "Vast wetlands teeming with capybaras & caimans", noteAr: "أهوار إبيرا الطبيعية وموطن الكابيبارا" },
      { nameEs: "Ruinas de San Ignacio", noteEn: "Red-stone 17th-century jungle ruins in Misiones", noteAr: "آثار سان إغناسيو التاريخية وسط الغابة" },
    ],
    localPhrase: {
      es: "Hace calor en Misiones; tomate un tereré bien frío con chipá recién hecho.",
      en: "It's hot in Misiones; have an ice-cold tereré with freshly baked chipá.",
      ar: "الجو حار في ميسيونيس؛ اشرب تيريري مثلجاً مع تشيبا طازجة.",
    },
    quiz: {
      questionEn: "What is 'Tereré' enjoyed in Northeast Argentina?",
      questionAr: "ما هو مشروب التيريري (Tereré) المشهور في شمال شرق الأرجنتين؟",
      options: ["Cold/iced yerba mate with herbs or citrus", "Hot baked meat pie", "Wool Andean poncho"],
      correctIndex: 0,
    },
  },
  {
    id: "cuyo",
    color: "#a855f7",
    badge: "🍇 Cordillera",
    mapX: 37,
    mapY: 36,
    nameEs: "Región de Cuyo",
    nameEn: "Cuyo & High Andes (Mendoza)",
    nameAr: "إقليم كويو وجبال الأنديز العالية (ميندوزا)",
    provincesEn: "Mendoza · San Juan · San Luis",
    provincesAr: "ميندوزا · سان خوان · سان لويس",
    vibeEn: "Sunny oasis boulevards shaded by sycamore trees facing Aconcagua — highest peak in the Americas.",
    vibeAr: "واحات مشمسة وشوارع مظللة بالأشجار تواجه قمة أكونكاغوا، أعلى قمة في الأمريكتين.",
    clothing: {
      titleEn: "Vendimia Harvest Costumes & Mountain Layers",
      titleAr: "أزياء موسم الحصاد والمعاطف الجبلية",
      itemsEn: [
        "Grape Harvest Festival (Vendimia) embroidered tunics",
        "Andean trekking jackets & knit scarves for high passes",
        "Leather riding boots & felt hats",
      ],
      itemsAr: [
        "أزياء مهرجان فينديميا التراثية المطرزة",
        "سترات وأوشحة صوفية للرحلات الجبلية عند ممر الأنديز",
        "أحذية جلدية تقليدية للركوب والجبال",
      ],
    },
    food: {
      titleEn: "Slow-Braised Dishes & Mountain Pastries",
      titleAr: "أطباق الأنديز المطهوة ببطء والمعجنات التقليدية",
      dishes: [
        { nameEs: "Carne a la olla", descEn: "Tender beef slow-braised with vegetables & spices", descAr: "لحم مطهو ببطء لساعات مع الخضار والتوابل الجبلية" },
        { nameEs: "Sopaipillas cuyanas", descEn: "Golden crispy fried dough flatbread for rainy afternoons", descAr: "فطائر مقرمشة ذهبية تُقدّم مع الشاي أو المتة" },
        { nameEs: "Alfajores mendocinos", descEn: "Soft cookies filled with sweet dulce de leche", descAr: "بسكويت محشو بدولسي دي ليتشي اللذيذ" },
      ],
    },
    landmarks: [
      { nameEs: "Cerro Aconcagua (6,961 m)", noteEn: "Highest mountain outside Asia", noteAr: "جبل أكونكاغوا — أعلى قمة خارج آسيا" },
      { nameEs: "Puente del Inca", noteEn: "Natural mineral-arch bridge in orange rock", noteAr: "جسر الإنكا الصخري الطبيعي ذو الألوان البرتقالية" },
      { nameEs: "Parque General San Martín", noteEn: "Iconic oasis park overlooking the Andes in Mendoza", noteAr: "متنزه سان مارتين المطل على قمم الأنديز" },
    ],
    localPhrase: {
      es: "Desde Mendoza se ve toda la Cordillera de los Andes nevada.",
      en: "From Mendoza you can see the whole snow-capped Andes mountain range.",
      ar: "من ميندوزا يمكنك رؤية سلسلة جبال الأنديز المكسوة بالثلوج.",
    },
    quiz: {
      questionEn: "Which towering peak stands in Cuyo (Mendoza)?",
      questionAr: "أي قمة شاهقة تقع في إقليم كويو (ميندوزا)؟",
      options: ["Cerro Aconcagua", "Obelisco", "Cataratas del Iguazú"],
      correctIndex: 0,
    },
  },
  {
    id: "pampa-cordoba",
    color: "#eab308",
    badge: "🐴 Tierra Gaucha",
    mapX: 49,
    mapY: 40,
    nameEs: "La Pampa y Córdoba",
    nameEn: "The Pampas & Sierras of Córdoba",
    nameAr: "سهول البامبا وتلال قرطبة (أرض الغاوتشو)",
    provincesEn: "Córdoba · Santa Fe · La Pampa · Buenos Aires Province",
    provincesAr: "قرطبة · سانتا في · لا بامبا · إقليم بوينس آيرس",
    vibeEn: "Endless green plains, horse ranches (estancias), Córdoba humor & the iconic Argentine gaucho heritage.",
    vibeAr: "سهول خضراء لا متناهية، مزارع الخيول، روح الفكاهة القرطبية وإرث فرسان الغاوتشو.",
    clothing: {
      titleEn: "Authentic Gaucho Traditional Attire",
      titleAr: "لبس الغاوتشو الأرجنتيني الأصيل",
      itemsEn: [
        "Boina (wool beret) or black felt gaucho hat + neck scarf",
        "Bombachas de campo (wide pleated traditional trousers)",
        "Faja & Rastra (silver-coin leather belt) + Poncho Pampa",
      ],
      itemsAr: [
        "قبعة البوينا (Boina) الصوفية ومنديل العنق المربوط",
        "سروال بومباتشاس دي كامبو الفضفاض الخاص بالفرسان",
        "حزام الراسترا الجلدي بالعملات الفضية والبونشو التقليدي",
      ],
    },
    food: {
      titleEn: "Estancia Grill & Sweet Córdoba Pastries",
      titleAr: "مشاوي البامبا وحلويات قرطبة",
      dishes: [
        { nameEs: "Asado pampeano", descEn: "Wood-fired beef ribs slow-roasted over glowing embers", descAr: "لحم البامبا المشوي ببطء على جمر الخشب الطبيعي" },
        { nameEs: "Pastelitos criollos", descEn: "Flaky fried pastries filled with quince or sweet potato", descAr: "فطائر مقرمشة محشوة بمربى السفرجل أو البطاطا الحلوة" },
        { nameEs: "Mate amargo", descEn: "Bitter mate shared at dawn in the countryside", descAr: "متة سادة تُشرب فجراً وسط المراعي" },
      ],
    },
    landmarks: [
      { nameEs: "San Antonio de Areco", noteEn: "Capital of Gaucho tradition & silver workshops", noteAr: "عاصمة تراث الغاوتشو وورش الفضة في البامبا" },
      { nameEs: "Sierras de Córdoba & Villa General Belgrano", noteEn: "Rolling mountains, rivers and alpine villages", noteAr: "تلال قرطبة والوديان النهرية الساحرة" },
      { nameEs: "Monumento a la Bandera (Rosario)", noteEn: "Where the Argentine sky-blue & white flag first flew", noteAr: "نصب العلم الأرجنتيني في مدينة روزاريو" },
    ],
    localPhrase: {
      es: "Un buen gaucho arranca la mañana con mate amargo y bombachas de campo.",
      en: "A true gaucho starts the morning with bitter mate and field bombachas.",
      ar: "يبدأ الغاوتشو الأصيل صباحه بالمتة السادة وسروال الـ bombachas الريفي.",
    },
    quiz: {
      questionEn: "What are traditional wide pleated Argentine gaucho trousers called?",
      questionAr: "ما اسم السروال التقليدي الواسع الذي يرتديه الغاوتشو في الأرجنتين؟",
      options: ["Bombachas de campo", "Medialunas", "Subte"],
      correctIndex: 0,
    },
  },
  {
    id: "buenos-aires",
    color: "#38bdf8",
    badge: "🏙️ Río de la Plata",
    mapX: 67,
    mapY: 37,
    nameEs: "Buenos Aires (CABA)",
    nameEn: "Buenos Aires & Río de la Plata",
    nameAr: "بوينس آيرس وريو دي لا بلاتا",
    provincesEn: "Ciudad Autónoma de Buenos Aires · Tigre Delta",
    provincesAr: "العاصمة بوينس آيرس · دلتا تيغري",
    vibeEn: "Tango milongas, 24-hour bookstores, colorful La Boca houses, classic cafés and fast-paced Rioplatense Spanish.",
    vibeAr: "ساحات التانغو، المكتبات التاريخية، بيوت لا بوكا الملوّنة، المقاهي العريقة ولهجة البورتينيو.",
    clothing: {
      titleEn: "Tango Elegance & Casual Porteño Street Style",
      titleAr: "أناقة التانغو وأسلوب شارع بوينس آيرس",
      itemsEn: [
        "Classic tango fedora hat, dark vest & slit dance dress",
        "Smart-casual Porteño coats, scarves & sneakers for walking",
        "Termo & mate tucked cleanly under the arm everywhere!",
      ],
      itemsAr: [
        "بدلة وقبعة التانغو الكلاسيكية وفستان التانغو الأنيق",
        "الأزياء البورتينية العصرية الأنيقة للمشي في باليرمو وريكوليتا",
        "حمل الترمس والمتة تحت الذراع أثناء التنقل في المدينة!",
      ],
    },
    food: {
      titleEn: "Cafés Notables, Pizzerías & Street Parrilla",
      titleAr: "مقاهي بوينس آيرس العريقة والبيتزا والمشاوي",
      dishes: [
        { nameEs: "Café con leche y medialunas", descEn: "Iconic sweet butter croissants for breakfast", descAr: "قهوة بالحليب مع اثنين ميديالونا بالزبدة على الفطور" },
        { nameEs: "Choripán con chimichurri", descEn: "Grilled sausage sandwich with herb-garlic sauce", descAr: "ساندويتش تشوريبان مشوي بصلصة التشيميتشوري" },
        { nameEs: "Fugazzeta rellena", descEn: "Thick Argentine cheese-stuffed onion pizza", descAr: "بيتزا بوينس آيرس السميكة المحشوة بالجبن والبصل" },
      ],
    },
    landmarks: [
      { nameEs: "El Obelisco (Av. 9 de Julio)", noteEn: "The beating heart of Avenida Corrientes & Buenos Aires", noteAr: "المسلة الشهيرة في قلب شارع 9 دي خوليو" },
      { nameEs: "Caminito (La Boca)", noteEn: "Brightly painted tin-house alley & street tango", noteAr: "حي كامينييتو الشهير ببيوته الملوّنة ورقص التانغو" },
      { nameEs: "El Ateneo Grand Splendid", noteEn: "1919 theater transformed into a breathtaking bookstore", noteAr: "مسرح تاريخي تحوّل إلى أشهر وأجمل مكتبة في العالم" },
    ],
    localPhrase: {
      es: "Che, nos encontramos en el Obelisco y vamos caminando por Corrientes.",
      en: "Hey, let's meet at the Obelisco and walk down Corrientes Avenue.",
      ar: "يا صاح، لنلتقِ عند الأوبيليسكو ونتمشى في شارع كورينتس.",
    },
    quiz: {
      questionEn: "Which historic Buenos Aires theater is today one of the world's most famous bookstores?",
      questionAr: "ما اسم المسرح الشهير في بوينس آيرس الذي تحول اليوم لأجمل مكتبة في العالم؟",
      options: ["El Ateneo Grand Splendid", "Salinas Grandes", "Glaciar Perito Moreno"],
      correctIndex: 0,
    },
  },
  {
    id: "patagonia",
    color: "#6366f1",
    badge: "🏔️ Fin del Mundo",
    mapX: 39,
    mapY: 61,
    nameEs: "La Patagonia",
    nameEn: "Patagonia, Glaciers & Tierra del Fuego",
    nameAr: "باتاغونيا والأنهار الجليدية وأوشوايا (نهاية العالم)",
    provincesEn: "Bariloche (Río Negro) · Santa Cruz · Tierra del Fuego",
    provincesAr: "باريلوتشي · سانتا كروز · تييرا ديل فويغو (أوشوايا)",
    vibeEn: "Turquoise glacial lakes, towering granite spires, Bariloche chocolate shops and sub-Antarctic Ushuaia.",
    vibeAr: "البحيرات الفيروزية والقمم الجليدية الشاهقة، شوكولاتة باريلوتشي ومدينة أوشوايا في أقصى جنوب الأرض.",
    clothing: {
      titleEn: "Patagonian Wool Ponchos & Alpine Gear",
      titleAr: "أصواف باتاغونيا الدافئة ومعاطف الثلج",
      itemsEn: [
        "Thick Patagonian sheep-wool sweaters & woven beanies",
        "Windproof shell jackets for strong Andean gusts",
        "Heavy mountain boots for hiking ice & forest trails",
      ],
      itemsAr: [
        "كنزات وقبعات صوف باتاغونيا السميك المنسوج محلياً",
        "سترات مقاومة لرياح الجنوب القوية ودرجات التجمد",
        "أحذية التسلق والثلج لاستكشاف الأنهار الجليدية",
      ],
    },
    food: {
      titleEn: "Artisan Chocolate, Trout & Patagonian Lamb",
      titleAr: "شوكولاتة باريلوتشي وسمك السلمون ولحم الخروف الباتاغوني",
      dishes: [
        { nameEs: "Chocolate artesanal de Bariloche", descEn: "Rich alpine chocolate with berries & almonds", descAr: "شوكولاتة باريلوتشي المصنوعة يدوياً مع التوت البري" },
        { nameEs: "Cordero patagónico al asador", descEn: "Whole lamb slow-roasted upright beside open flames", descAr: "خروف باتاغونيا المشوي ببطء على الطريقة الأرجنتينية الجنوبية" },
        { nameEs: "Trucha patagónica", descEn: "Crystal-lake mountain trout seared with herbs", descAr: "سمك التراوت الجبلي الطازج من البحيرات الجليدية" },
      ],
    },
    landmarks: [
      { nameEs: "Glaciar Perito Moreno (El Calafate)", noteEn: "Towering 60m blue ice wall that calves dramatically", noteAr: "نهر بيريتو مورينو الجليدي الأزرق العملاق" },
      { nameEs: "Monte Fitz Roy (El Chaltén)", noteEn: "Dramatic granite peaks of Los Glaciares Park", noteAr: "قمة فيتز روي الشهيرة لعشاق التسلق" },
      { nameEs: "Ushuaia — Fin del Mundo", noteEn: "The southernmost city on Earth on the Beagle Channel", noteAr: "مدينة أوشوايا — أقصى مدينة مأهولة في جنوب الكوكب" },
    ],
    localPhrase: {
      es: "En Bariloche hace frío, así que merendamos chocolate caliente mirando el lago.",
      en: "It's cold in Bariloche, so we have hot chocolate looking out at the lake.",
      ar: "الجو بارد في باريلوتشي، لذا نشرب شوكولاتة ساخنة مطلين على البحيرة.",
    },
    quiz: {
      questionEn: "Which Argentine city is famously known as 'El Fin del Mundo' (The End of the World)?",
      questionAr: "أي مدينة أرجنتينية تُلقّب بـ 'نهاية العالم' (Fin del Mundo)؟",
      options: ["Ushuaia (Patagonia)", "Salta (NOA)", "Rosario (Pampa)"],
      correctIndex: 0,
    },
  },
];
