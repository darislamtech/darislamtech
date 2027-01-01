import type { Course, CourseLesson, CourseVideo, Localized } from "./types";

// The channel's series on the Learn path, each with its lessons in order. A lesson opens once its YouTube video is
// public: give it `youtubeId` and, while the video is scheduled, `publishAt` (the time YouTube publishes it). Until
// then it shows as «قريبًا». The questions and their answers are not here: the repository is public, so they live only
// in the database (`npm run db:seed-questions`).

const text = (ar: string, en: string): Localized => ({ ar, en });

const lesson = (number: number, title: Localized, video?: CourseVideo): CourseLesson => ({
  number,
  title,
  ...video,
});

export const courses: Course[] = [
  {
    slug: "aqeedah",
    // The step of the curriculum map (src/content/learn.ts) that this series fills.
    step: "aqeedah",
    title: text("سلسلة العقيدة", "The Aqeedah (creed) series"),
    description: text(
      "دورة تشرح العقيدة الصحيحة من البداية: معناها ومصادرها، والتوحيد بأقسامه، وأركان الإيمان، ونواقض التوحيد من الكفر والشرك والبدعة، وما يجب للصحابة والأولياء.",
      "A course that explains the sound creed from the beginning: its meaning and sources, tawhid and its kinds, the pillars of faith, what breaks tawhid (disbelief, shirk and innovation), and what is owed to the Companions and the righteous.",
    ),
    intro: {
      title: text("المقدمة: ماذا ستتعلم في سلسلة العقيدة؟", "Introduction: what will you learn in the Aqeedah series?"),
      youtubeId: "53PS8quAocI",
      publishAt: "2026-12-26T17:00:00Z",
    },
    videoMinutes: 520,
    lessons: [
      lesson(
        1,
        text("معنى العقيدة الصحيحة، وأهميتها، وميزاتها", "The sound creed: its meaning, importance and features"),
        { youtubeId: "1U4T9NpkRvk", publishAt: "2026-12-26T17:00:00Z" },
      ),
      lesson(
        2,
        text("من أين نأخذ عقيدتنا؟ مصادر تلقي العقيدة الصحيحة", "Where do we take our creed from? Its sources"),
        { youtubeId: "36fK9PLMJZY", publishAt: "2026-12-27T17:00:00Z" },
      ),
      lesson(
        3,
        text(
          "أصول أهل السنة في إثبات مسائل العقيدة، وبدعة «إعادة فهم النص»",
          "How Ahl al-Sunnah establish matters of creed, and the innovation of \"re-reading the text\"",
        ),
        { youtubeId: "JxcX1cA8D3s", publishAt: "2026-12-28T17:00:00Z" },
      ),
      lesson(
        4,
        text(
          "لماذا ينحرف الناس عن العقيدة؟ الهوى والكبر والغلو في الصالحين",
          "Why do people stray from the creed? Desire, arrogance and excess over the righteous",
        ),
        { youtubeId: "JRSOyFSsj7Y", publishAt: "2026-12-29T17:00:00Z" },
      ),
      lesson(
        5,
        text(
          "كيف تحمي نفسك من الانحراف؟ وسائل الوقاية، والبعد عن الغلو",
          "How to protect yourself from straying: safeguards, and keeping away from excess",
        ),
        { youtubeId: "VfdtFEOBQaI", publishAt: "2026-12-30T17:00:00Z" },
      ),
      lesson(
        6,
        text(
          "التوحيد: تعريفه ومنزلته وأثره عليك، وأنه سبب الأمن في الدنيا والآخرة",
          "Tawhid: its definition, rank and effect on you, and how it brings safety in this life and the next",
        ),
        { youtubeId: "Ov7rPA9Ltz4", publishAt: "2026-12-31T17:00:00Z" },
      ),
      lesson(
        7,
        text(
          "التوحيد هو الإسلام دين الأنبياء جميعًا، وبطلان «الأديان السماوية الثلاثة»",
          "Tawhid is Islam, the religion of all the prophets, and the error of \"the three heavenly religions\"",
        ),
        { youtubeId: "oAF-lFN9HaQ", publishAt: "2027-01-01T17:00:00Z" },
      ),
      lesson(
        8,
        text(
          "أركان التوحيد: النفي والإثبات، وبطلان «حرية الاعتقاد»",
          "The pillars of tawhid: negation and affirmation, and the error of \"freedom of belief\"",
        ),
        { youtubeId: "BmV7uWxS_Vs", publishAt: "2027-01-02T05:00:00Z" },
      ),
      lesson(
        9,
        text(
          "توحيد الربوبية: الخلق والملك والتدبير، وإقرار الكفار به، وآثاره الإيمانية",
          "Tawhid of Lordship: creation, dominion and control, the disbelievers' acknowledgement of it, and its fruits",
        ),
        { youtubeId: "cz1PU-Tc6E8", publishAt: "2027-01-02T09:00:00Z" },
      ),
      lesson(
        10,
        text(
          "أدلة وجود الله من غير الشرع: الفطرة والعقل والحس",
          "Proofs of God's existence beyond revelation: innate nature, reason and the senses",
        ),
        { youtubeId: "UFOOsUiybWQ", publishAt: "2027-01-02T13:00:00Z" },
      ),
      lesson(
        11,
        text(
          "توحيد الألوهية: معناه وأهميته وكلمة التوحيد وشروطها",
          "Tawhid of worship: its meaning and importance, and the word of tawhid and its conditions",
        ),
        { youtubeId: "FX_Bg-Ll2EI", publishAt: "2027-01-02T17:00:00Z" },
      ),
      lesson(
        12,
        text("العبادة: معناها وأركانها وشرطا قبولها", "Worship: its meaning, pillars and the two conditions of its acceptance"),
        { youtubeId: "Dj9KpLzJ97w", publishAt: "2027-01-03T05:00:00Z" },
      ),
      lesson(
        13,
        text(
          "توحيد الأسماء والصفات: منهج السلف، والتحريف والتعطيل والتمثيل، وأدلة الإثبات",
          "Tawhid of the Names and Attributes: the way of the Salaf, distortion, denial and likening, and the proofs",
        ),
        { youtubeId: "7XrMf9bRERo", publishAt: "2027-01-03T09:00:00Z" },
      ),
      lesson(
        14,
        text(
          "الإلحاد في أسماء الله وصفاته، ومعنى إحصائها",
          "Deviation in Allah's Names and Attributes, and what \"enumerating\" them means",
        ),
        { youtubeId: "WJar6fyMeoc", publishAt: "2027-01-03T13:00:00Z" },
      ),
      lesson(
        15,
        text("قواعد أهل السنة في الأسماء والصفات بأمثلة", "The rules of Ahl al-Sunnah on the Names and Attributes, with examples"),
        { youtubeId: "BAUIH4Cesgg", publishAt: "2027-01-03T17:00:00Z" },
      ),
      lesson(
        16,
        text("أمثلة تطبيقية في إثبات أسماء الله وصفاته", "Worked examples of affirming Allah's Names and Attributes"),
        { youtubeId: "ynK9ItprPj8", publishAt: "2027-01-04T05:00:00Z" },
      ),
      lesson(
        17,
        text(
          "أقسام صفات الله عز وجل، والقاعدة في التعامل مع كيفياتها",
          "The kinds of Allah's Attributes, and the rule on how they are",
        ),
        { youtubeId: "QTaCM0guxes", publishAt: "2027-01-04T09:00:00Z" },
      ),
      lesson(
        18,
        text(
          "ثمرات الإيمان بأسماء الله وصفاته، وجوانب تطبيقية لآثاره الإيمانية",
          "The fruits of believing in Allah's Names and Attributes, and living by them",
        ),
        { youtubeId: "nTpqkV-uaPk", publishAt: "2027-01-04T13:00:00Z" },
      ),
      lesson(
        19,
        text("الإيمان بالملائكة والكتب", "Belief in the angels and the books"),
        { youtubeId: "_qhmYCAwIF0", publishAt: "2027-01-04T17:00:00Z" },
      ),
      lesson(
        20,
        text("الإيمان بالرسل", "Belief in the messengers"),
        { youtubeId: "MQwSTOOYGVs", publishAt: "2027-01-05T05:00:00Z" },
      ),
      lesson(
        21,
        text("الإيمان باليوم الآخر، والإيمان بالقضاء والقدر", "Belief in the Last Day, and in divine decree"),
        { youtubeId: "4wGc_nANEno", publishAt: "2027-01-05T09:00:00Z" },
      ),
      lesson(
        22,
        text("الكفر، أنواعه، والفروق بين الكفر الأكبر والأصغر", "Disbelief, its kinds, and major versus minor disbelief"),
        { youtubeId: "xkY81I9xZhQ", publishAt: "2027-01-05T13:00:00Z" },
      ),
      lesson(
        23,
        text("الشرك، تعريفه، وخطره، وأنواع الشرك الأكبر", "Shirk: its definition, its danger and the kinds of major shirk"),
        { youtubeId: "67gR1yg2ivk", publishAt: "2027-01-05T17:00:00Z" },
      ),
      lesson(
        24,
        text("سد الذرائع الموصلة للشرك: القبور، والرقى", "Closing the paths to shirk: graves and incantations"),
        { youtubeId: "ANzd9KQ41H0", publishAt: "2027-01-06T05:00:00Z" },
      ),
      lesson(
        25,
        text("الشرك الأصغر وأقسامه", "Minor shirk and its kinds"),
        { youtubeId: "pkG4Btj6VN8", publishAt: "2027-01-06T09:00:00Z" },
      ),
      lesson(
        26,
        text("التوسل وأقسامه", "Seeking a means to Allah (tawassul) and its kinds"),
        { youtubeId: "OzIXF03KH5Y", publishAt: "2027-01-06T13:00:00Z" },
      ),
      lesson(
        27,
        text(
          "الإلحاد المعاصر: معناه، وأسبابه، وأفكاره، وشبه الملاحدة والرد عليها، وسبل الوقاية منه",
          "Modern atheism: its meaning, causes and ideas, the atheists' doubts and their answers, and how to stay safe",
        ),
        { youtubeId: "3_DvfKd0r_w", publishAt: "2027-01-06T17:00:00Z" },
      ),
      lesson(
        28,
        text(
          "البدعة: تعريفها، وحكمها، وخطرها، وأمثلتها، وأقسامها",
          "Innovation (bid'ah): its definition, ruling, danger, examples and kinds",
        ),
        { youtubeId: "cgkhlEdY4AQ", publishAt: "2027-01-07T05:00:00Z" },
      ),
      lesson(
        29,
        text("التكفير وضوابطه", "Declaring someone a disbeliever (takfir) and its conditions"),
        { youtubeId: "jg3tIeCizgc", publishAt: "2027-01-07T09:00:00Z" },
      ),
      lesson(
        30,
        text("أشراط الساعة الصغرى والكبرى، وثمرات الإيمان بها", "The minor and major signs of the Hour, and the fruits of believing in them"),
        { youtubeId: "qoKQptKTAAM", publishAt: "2027-01-07T13:00:00Z" },
      ),
      lesson(
        31,
        text(
          "الصحابة وآل البيت: تعريفهم، وفضلهم، وموقف المسلم مما وقع بينهم، وحرمة سبهم، والواجب تجاههم",
          "The Companions and the Prophet's family: who they are, their virtue, the Muslim's stance on their disputes, and what we owe them",
        ),
        { youtubeId: "8NfLyd0zCkY", publishAt: "2027-01-07T17:00:00Z" },
      ),
      lesson(
        32,
        text(
          "الأولياء وكراماتهم، والتحذير من الغلو فيهم وفي قبورهم",
          "The friends of Allah and their wonders, and the warning against excess over them and their graves",
        ),
        { youtubeId: "xeaHsOP2O4s", publishAt: "2027-01-08T05:00:00Z" },
      ),
      lesson(
        33,
        text("الشفاعة: تعريفها، وأقسامها، وشروطها", "Intercession: its definition, kinds and conditions"),
        { youtubeId: "oYIoUMdhObY", publishAt: "2027-01-08T09:00:00Z" },
      ),
    ],
  },
  {
    slug: "tarbiyah",
    step: "tarbiyah",
    title: text("سلسلة التربية الإسلامية", "The Tarbiyah (Islamic character) series"),
    description: text(
      "دورة تعلّمك كيف يصلح قلبك وعملك، في أربع وحدات: الحقوق، وأعمال القلوب، والآداب الشرعية، وأمراض القلوب.",
      "A course that teaches you how to set your heart and your deeds right, in four units: rights, the deeds of the heart, Islamic manners, and the diseases of the heart.",
    ),
    intro: {
      title: text("المقدمة: ماذا ستتعلم في سلسلة التربية الإسلامية؟", "Introduction: what will you learn in the Tarbiyah series?"),
      youtubeId: "tNp__ougAwY",
      publishAt: "2027-01-09T04:30:00Z",
    },
    videoMinutes: 546,
    lessons: [
      lesson(
        1,
        text(
          "حق الله على العباد: الحياء منه وتعظيمه",
          "Allah's right over His servants: modesty before Him and revering Him",
        ),
        { youtubeId: "RTbqm0yO-dI", publishAt: "2027-01-09T05:00:00Z" },
      ),
      lesson(
        2,
        text(
          "حق النبي ﷺ على أمته، وصور الغلو فيه",
          "The Prophet's ﷺ right over his nation, and forms of excess about him",
        ),
        { youtubeId: "n86L_MzZmbo", publishAt: "2027-01-09T09:00:00Z" },
      ),
      lesson(
        3,
        text(
          "حق الصحابة رضي الله عنهم",
          "The right of the Companions (may Allah be pleased with them)",
        ),
        { youtubeId: "AiPaipGX2DE", publishAt: "2027-01-09T13:00:00Z" },
      ),
      lesson(
        4,
        text(
          "حق العلماء",
          "The right of the scholars",
        ),
        { youtubeId: "rWVqgCZUNdo", publishAt: "2027-01-09T17:00:00Z" },
      ),
      lesson(
        5,
        text(
          "حق الوالدين، وخطر العقوق",
          "The right of parents, and the danger of disobeying them",
        ),
        { youtubeId: "LVL6Z8B4so8", publishAt: "2027-01-10T05:00:00Z" },
      ),
      lesson(
        6,
        text(
          "حق الأولاد على الوالدين",
          "The children's right over their parents",
        ),
        { youtubeId: "Lab5on5c5Kk", publishAt: "2027-01-10T09:00:00Z" },
      ),
      lesson(
        7,
        text(
          "حقوق الزوجين: حق الزوج وحق الزوجة",
          "The rights of spouses: the husband's right and the wife's right",
        ),
        { youtubeId: "pLilaViPrkY", publishAt: "2027-01-10T13:00:00Z" },
      ),
      lesson(
        8,
        text(
          "صلة الرحم وحكم قطعها",
          "Keeping ties of kinship, and the ruling on cutting them",
        ),
        { youtubeId: "oypfMr3sHSM", publishAt: "2027-01-10T17:00:00Z" },
      ),
      lesson(
        9,
        text(
          "حقوق الجار",
          "The rights of neighbours",
        ),
        { youtubeId: "KGbIDyDUvXU", publishAt: "2027-01-11T05:00:00Z" },
      ),
      lesson(
        10,
        text(
          "الضيف والمضيف: حقوق ومسائل",
          "Guest and host: rights and rulings",
        ),
        { youtubeId: "uwalU024SFQ", publishAt: "2027-01-11T09:00:00Z" },
      ),
      lesson(
        11,
        text(
          "حقوق العامل ورب العمل",
          "The rights of the worker and the employer",
        ),
        { youtubeId: "Bz9uJpSucHw", publishAt: "2027-01-11T13:00:00Z" },
      ),
      lesson(
        12,
        text(
          "حق الراعي والرعية",
          "The right of the ruler and the ruled",
        ),
        { youtubeId: "tEEQ1LNmL7c", publishAt: "2027-01-11T17:00:00Z" },
      ),
      lesson(
        13,
        text(
          "الإخلاص: علاماته وثمراته",
          "Sincerity (ikhlas): its signs and fruits",
        ),
        { youtubeId: "IZXOR3DtXnc", publishAt: "2027-01-12T05:00:00Z" },
      ),
      lesson(
        14,
        text(
          "التقوى: مراتبها وثمراتها",
          "Taqwa: its levels and fruits",
        ),
        { youtubeId: "V-9GtKFWe3M", publishAt: "2027-01-12T09:00:00Z" },
      ),
      lesson(
        15,
        text(
          "الخوف والرجاء: كيف يجمع المؤمن بينهما؟",
          "Fear and hope: how does the believer hold both?",
        ),
        { youtubeId: "F_OymT6AZ-o", publishAt: "2027-01-12T13:00:00Z" },
      ),
      lesson(
        16,
        text(
          "محبة الله: أسبابها وثمراتها",
          "Love of Allah: what brings it and what it yields",
        ),
        { youtubeId: "bQ9TUfJVa6k", publishAt: "2027-01-12T17:00:00Z" },
      ),
      lesson(
        17,
        text(
          "الصبر والشكر: نصفا الإيمان",
          "Patience and gratitude: the two halves of faith",
        ),
        { youtubeId: "Toqh9bk-Eaw", publishAt: "2027-01-13T05:00:00Z" },
      ),
      lesson(
        18,
        text(
          "الورع: ترك الشبهات خوفًا من الحرام",
          "Scrupulousness (wara'): leaving the doubtful for fear of the forbidden",
        ),
        { youtubeId: "14fJQew_rms", publishAt: "2027-01-13T09:00:00Z" },
      ),
      lesson(
        19,
        text(
          "الرضا بالله وبقضائه: كيف نصل إليه؟",
          "Contentment with Allah and His decree: how do we reach it?",
        ),
        { youtubeId: "qT7-ZXZLwqY", publishAt: "2027-01-13T13:00:00Z" },
      ),
      lesson(
        20,
        text(
          "التفكر: مجالاته وحدوده وثمراته",
          "Reflection: its fields, limits and fruits",
        ),
        { youtubeId: "mtmrGJ1JA24", publishAt: "2027-01-13T17:00:00Z" },
      ),
      lesson(
        21,
        text(
          "محاسبة النفس: كيف تحاسب نفسك؟",
          "Self-accounting: how to hold yourself to account",
        ),
        { youtubeId: "j53ykEvh94A", publishAt: "2027-01-14T05:00:00Z" },
      ),
      lesson(
        22,
        text(
          "التوكل على الله والأخذ بالأسباب",
          "Reliance on Allah, and taking the means",
        ),
        { youtubeId: "J9d-hB_fuL0", publishAt: "2027-01-14T09:00:00Z" },
      ),
      lesson(
        23,
        text(
          "الأدب مع الله ورسوله ﷺ",
          "Good manners with Allah and His Messenger ﷺ",
        ),
        { youtubeId: "lIajZFSw3fg", publishAt: "2027-01-14T13:00:00Z" },
      ),
      lesson(
        24,
        text(
          "آداب النوم والاستيقاظ",
          "Manners of sleeping and waking",
        ),
        { youtubeId: "s6xUIesVvJg", publishAt: "2027-01-14T17:00:00Z" },
      ),
      lesson(
        25,
        text(
          "آداب الطعام والشراب",
          "Manners of eating and drinking",
        ),
        { youtubeId: "w12Idx7gt_E", publishAt: "2027-01-15T05:00:00Z" },
      ),
      lesson(
        26,
        text(
          "آداب البيت والمشي",
          "Manners at home and when walking",
        ),
        { youtubeId: "scMVDTxSMbY", publishAt: "2027-01-15T09:00:00Z" },
      ),
      lesson(
        27,
        text(
          "آداب قضاء الحاجة",
          "Manners of relieving oneself",
        ),
        { youtubeId: "VJxqkgmMQ3Y", publishAt: "2027-01-15T13:00:00Z" },
      ),
      lesson(
        28,
        text(
          "آداب العطاس والتثاؤب",
          "Manners of sneezing and yawning",
        ),
        { youtubeId: "VxyTZGKcmGo", publishAt: "2027-01-15T17:00:00Z" },
      ),
      lesson(
        29,
        text(
          "آداب الكلام والنصيحة",
          "Manners of speech and giving advice",
        ),
        { youtubeId: "zWM7hzx6hdA", publishAt: "2027-01-16T05:00:00Z" },
      ),
      lesson(
        30,
        text(
          "عيادة المريض والتعزية: آداب وأحكام",
          "Visiting the sick and offering condolences: manners and rulings",
        ),
        { youtubeId: "sh4FBftb-Tg", publishAt: "2027-01-16T09:00:00Z" },
      ),
      lesson(
        31,
        text(
          "آداب السوق والبيع والشراء",
          "Manners of the market, buying and selling",
        ),
        { youtubeId: "6_xHXuQfO0E", publishAt: "2027-01-16T13:00:00Z" },
      ),
      lesson(
        32,
        text(
          "آداب المساجد ويوم الجمعة",
          "Manners of the mosque and of Friday",
        ),
        { youtubeId: "7FNh5QzguqI", publishAt: "2027-01-16T17:00:00Z" },
      ),
      lesson(
        33,
        text(
          "آداب الدعاء وأوقات الإجابة",
          "Manners of supplication, and the times it is answered",
        ),
        { youtubeId: "Cl_ATFWsN44", publishAt: "2027-01-17T05:00:00Z" },
      ),
      lesson(
        34,
        text(
          "القلب وخطر أمراضه، والإعراض عن الشرع",
          "The heart, the danger of its diseases, and turning away from the Shari'ah",
        ),
        { youtubeId: "2-VZAXbo7nA", publishAt: "2027-01-17T09:00:00Z" },
      ),
      lesson(
        35,
        text(
          "الغفلة: أسبابها وعلاجها",
          "Heedlessness: its causes and cure",
        ),
        { youtubeId: "c5cGHJJ5Ogg", publishAt: "2027-01-17T13:00:00Z" },
      ),
      lesson(
        36,
        text(
          "اتباع الهوى: أضراره وعلاجه",
          "Following desires: its harms and cure",
        ),
        { youtubeId: "FUhIATxcmQs", publishAt: "2027-01-17T17:00:00Z" },
      ),
      lesson(
        37,
        text(
          "حب الدنيا: مظاهره وعلاجه",
          "Love of this world: its signs and cure",
        ),
        { youtubeId: "CyR-K13GEig", publishAt: "2027-01-18T05:00:00Z" },
      ),
      lesson(
        38,
        text(
          "الشهوة المحرمة والعشق: الوقاية والعلاج",
          "Forbidden lust and infatuation: prevention and cure",
        ),
        { youtubeId: "mOm4iSPzeqU", publishAt: "2027-01-18T09:00:00Z" },
      ),
      lesson(
        39,
        text(
          "الجدال والمراء: المحمود والمذموم",
          "Arguing and disputing: the praiseworthy and the blameworthy",
        ),
        { youtubeId: "jROvQbz3J94", publishAt: "2027-01-18T13:00:00Z" },
      ),
      lesson(
        40,
        text(
          "الكبر: أسبابه وعقوبته وعلاجه",
          "Arrogance: its causes, punishment and cure",
        ),
        { youtubeId: "9gPNDk58NXA", publishAt: "2027-01-18T17:00:00Z" },
      ),
      lesson(
        41,
        text(
          "الحسد: أحواله وأسبابه وعلاجه",
          "Envy: its forms, causes and cure",
        ),
        { youtubeId: "D_7pKdgC124", publishAt: "2027-01-19T05:00:00Z" },
      ),
      lesson(
        42,
        text(
          "كيف تكتشف أمراض قلبك؟ والتوبة",
          "How to discover your heart's diseases, and repentance",
        ),
        { youtubeId: "f7ehPdj903c", publishAt: "2027-01-19T09:00:00Z" },
      ),
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
