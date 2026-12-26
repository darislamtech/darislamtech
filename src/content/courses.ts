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
        { youtubeId: "BmV7uWxS_Vs", publishAt: "2027-01-02T17:00:00Z" },
      ),
      lesson(
        9,
        text(
          "توحيد الربوبية: الخلق والملك والتدبير، وإقرار الكفار به، وآثاره الإيمانية",
          "Tawhid of Lordship: creation, dominion and control, the disbelievers' acknowledgement of it, and its fruits",
        ),
        { youtubeId: "cz1PU-Tc6E8", publishAt: "2027-01-03T17:00:00Z" },
      ),
      lesson(
        10,
        text(
          "أدلة وجود الله من غير الشرع: الفطرة والعقل والحس",
          "Proofs of God's existence beyond revelation: innate nature, reason and the senses",
        ),
        { youtubeId: "UFOOsUiybWQ", publishAt: "2027-01-04T17:00:00Z" },
      ),
      lesson(
        11,
        text(
          "توحيد الألوهية: معناه وأهميته وكلمة التوحيد وشروطها",
          "Tawhid of worship: its meaning and importance, and the word of tawhid and its conditions",
        ),
        { youtubeId: "FX_Bg-Ll2EI", publishAt: "2027-01-05T17:00:00Z" },
      ),
      lesson(
        12,
        text("العبادة: معناها وأركانها وشرطا قبولها", "Worship: its meaning, pillars and the two conditions of its acceptance"),
        { youtubeId: "Dj9KpLzJ97w", publishAt: "2027-01-06T17:00:00Z" },
      ),
      lesson(
        13,
        text(
          "توحيد الأسماء والصفات: منهج السلف، والتحريف والتعطيل والتمثيل، وأدلة الإثبات",
          "Tawhid of the Names and Attributes: the way of the Salaf, distortion, denial and likening, and the proofs",
        ),
        { youtubeId: "7XrMf9bRERo", publishAt: "2027-01-07T17:00:00Z" },
      ),
      lesson(
        14,
        text(
          "الإلحاد في أسماء الله وصفاته، ومعنى إحصائها",
          "Deviation in Allah's Names and Attributes, and what \"enumerating\" them means",
        ),
        { youtubeId: "WJar6fyMeoc", publishAt: "2027-01-08T17:00:00Z" },
      ),
      lesson(
        15,
        text("قواعد أهل السنة في الأسماء والصفات بأمثلة", "The rules of Ahl al-Sunnah on the Names and Attributes, with examples"),
        { youtubeId: "BAUIH4Cesgg", publishAt: "2027-01-09T17:00:00Z" },
      ),
      lesson(
        16,
        text("أمثلة تطبيقية في إثبات أسماء الله وصفاته", "Worked examples of affirming Allah's Names and Attributes"),
        { youtubeId: "ynK9ItprPj8", publishAt: "2027-01-10T17:00:00Z" },
      ),
      lesson(
        17,
        text(
          "أقسام صفات الله عز وجل، والقاعدة في التعامل مع كيفياتها",
          "The kinds of Allah's Attributes, and the rule on how they are",
        ),
        { youtubeId: "QTaCM0guxes", publishAt: "2027-01-11T17:00:00Z" },
      ),
      lesson(
        18,
        text(
          "ثمرات الإيمان بأسماء الله وصفاته، وجوانب تطبيقية لآثاره الإيمانية",
          "The fruits of believing in Allah's Names and Attributes, and living by them",
        ),
        { youtubeId: "nTpqkV-uaPk", publishAt: "2027-01-12T17:00:00Z" },
      ),
      lesson(
        19,
        text("الإيمان بالملائكة والكتب", "Belief in the angels and the books"),
        { youtubeId: "_qhmYCAwIF0", publishAt: "2027-01-13T17:00:00Z" },
      ),
      lesson(
        20,
        text("الإيمان بالرسل", "Belief in the messengers"),
        { youtubeId: "MQwSTOOYGVs", publishAt: "2027-01-14T17:00:00Z" },
      ),
      lesson(
        21,
        text("الإيمان باليوم الآخر، والإيمان بالقضاء والقدر", "Belief in the Last Day, and in divine decree"),
        { youtubeId: "4wGc_nANEno", publishAt: "2027-01-15T17:00:00Z" },
      ),
      lesson(
        22,
        text("الكفر، أنواعه، والفروق بين الكفر الأكبر والأصغر", "Disbelief, its kinds, and major versus minor disbelief"),
        { youtubeId: "xkY81I9xZhQ", publishAt: "2027-01-16T17:00:00Z" },
      ),
      lesson(
        23,
        text("الشرك، تعريفه، وخطره، وأنواع الشرك الأكبر", "Shirk: its definition, its danger and the kinds of major shirk"),
        { youtubeId: "67gR1yg2ivk", publishAt: "2027-01-17T17:00:00Z" },
      ),
      lesson(
        24,
        text("سد الذرائع الموصلة للشرك: القبور، والرقى", "Closing the paths to shirk: graves and incantations"),
        { youtubeId: "ANzd9KQ41H0", publishAt: "2027-01-18T17:00:00Z" },
      ),
      lesson(
        25,
        text("الشرك الأصغر وأقسامه", "Minor shirk and its kinds"),
        { youtubeId: "pkG4Btj6VN8", publishAt: "2027-01-19T17:00:00Z" },
      ),
      lesson(
        26,
        text("التوسل وأقسامه", "Seeking a means to Allah (tawassul) and its kinds"),
        { youtubeId: "OzIXF03KH5Y", publishAt: "2027-01-20T17:00:00Z" },
      ),
      lesson(
        27,
        text(
          "الإلحاد المعاصر: معناه، وأسبابه، وأفكاره، وشبه الملاحدة والرد عليها، وسبل الوقاية منه",
          "Modern atheism: its meaning, causes and ideas, the atheists' doubts and their answers, and how to stay safe",
        ),
        { youtubeId: "3_DvfKd0r_w", publishAt: "2027-01-21T17:00:00Z" },
      ),
      lesson(
        28,
        text(
          "البدعة: تعريفها، وحكمها، وخطرها، وأمثلتها، وأقسامها",
          "Innovation (bid'ah): its definition, ruling, danger, examples and kinds",
        ),
        { youtubeId: "cgkhlEdY4AQ", publishAt: "2027-01-22T17:00:00Z" },
      ),
      lesson(
        29,
        text("التكفير وضوابطه", "Declaring someone a disbeliever (takfir) and its conditions"),
        { youtubeId: "jg3tIeCizgc", publishAt: "2027-01-23T17:00:00Z" },
      ),
      lesson(
        30,
        text("أشراط الساعة الصغرى والكبرى، وثمرات الإيمان بها", "The minor and major signs of the Hour, and the fruits of believing in them"),
        { youtubeId: "qoKQptKTAAM", publishAt: "2027-01-24T17:00:00Z" },
      ),
      lesson(
        31,
        text(
          "الصحابة وآل البيت: تعريفهم، وفضلهم، وموقف المسلم مما وقع بينهم، وحرمة سبهم، والواجب تجاههم",
          "The Companions and the Prophet's family: who they are, their virtue, the Muslim's stance on their disputes, and what we owe them",
        ),
        { youtubeId: "8NfLyd0zCkY", publishAt: "2027-01-25T17:00:00Z" },
      ),
      lesson(
        32,
        text(
          "الأولياء وكراماتهم، والتحذير من الغلو فيهم وفي قبورهم",
          "The friends of Allah and their wonders, and the warning against excess over them and their graves",
        ),
        { youtubeId: "xeaHsOP2O4s", publishAt: "2027-01-26T17:00:00Z" },
      ),
      lesson(
        33,
        text("الشفاعة: تعريفها، وأقسامها، وشروطها", "Intercession: its definition, kinds and conditions"),
        { youtubeId: "oYIoUMdhObY", publishAt: "2027-01-27T17:00:00Z" },
      ),
    ],
  },
];

export function getCourse(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}
