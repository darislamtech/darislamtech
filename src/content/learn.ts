import type { CurriculumStage, CurriculumStep, Localized } from "./types";

// «منهج دار الإسلام والتقنية», the Learn page: the owner's curriculum map (2026-11-28). Every path is made by our
// channel; its series and books are added to the steps as they are published. First the foundation stage (Islamic
// knowledge, and technology with English), then the specialization paths. Order follows the owner's map.

const text = (ar: string, en: string): Localized => ({ ar, en });

const step = (id: string, title: Localized, topics?: Localized<string[]>): CurriculumStep => ({ id, title, topics });

export const curriculum: CurriculumStage[] = [
  {
    id: "foundation",
    title: text("المسار التأسيسي", "The foundation stage"),
    columns: [
      {
        id: "sharia",
        title: text("التأسيس في العلم الشرعي", "Foundations of Islamic knowledge"),
        subtitle: text("ما لا يسع المسلمَ جهلُه", "What no Muslim may be ignorant of"),
        branches: [
          {
            id: "subjects",
            steps: [
              step("aqeedah", text("العقيدة", "Creed (Aqeedah)")),
              step("fiqh", text("الفقه", "Jurisprudence (Fiqh)")),
              step("tarbiyah", text("التربية الإسلامية", "Islamic character (Tarbiyah)")),
              step("hadith", text("الحديث", "Hadith")),
              step("seerah", text("السيرة", "The Prophet's biography (Seerah)")),
              step("tafsir", text("التفسير", "Quran exegesis (Tafsir)")),
              step("arabic", text("اللغة العربية", "Arabic language")),
            ],
          },
        ],
      },
      {
        id: "tech",
        title: text("مسار التقنية", "The technology path"),
        branches: [
          {
            id: "computing",
            steps: [
              step("computer", text("شرح الكمبيوتر وكيف تستخدمه", "The computer and how to use it")),
              step("browser", text("استخدام المتصفح وفتح المواقع", "Using the browser and opening websites")),
              step("tasks", text("تنظيم المهام", "Organizing your tasks")),
              step("security", text("فهم الأمان وتجنّب الاختراق", "Understanding security and avoiding hacks")),
              step("ai-life", text("استخدام أدوات الذكاء الاصطناعي في حياتك", "Using AI tools in your life")),
              step("ai-dawah", text("استخدام الذكاء الاصطناعي في صناعة محتوى دعوي", "Using AI to make da'wah content")),
              step("ai-products", text("استخدام الذكاء الاصطناعي في إنشاء منتجات بسيطة", "Using AI to build simple products")),
            ],
          },
          {
            id: "english",
            title: text("اللغة الإنجليزية", "English"),
            steps: [step("a1", text("المستوى A1", "Level A1")), step("a2", text("المستوى A2", "Level A2"))],
          },
        ],
      },
    ],
  },
  {
    id: "specialization",
    title: text("مسارات التخصص", "The specialization paths"),
    columns: [
      {
        id: "dawah",
        title: text("التخصص الدعوي", "Da'wah"),
        branches: [
          {
            id: "projects",
            steps: [
              step("spreading-islam", text("مقدمة في مشروع انتشار الإسلام", "Introduction to the project of spreading Islam")),
              step(
                "dawah-knowledge",
                text("مقدمة في مشروع الدعوة ونشر العلم الشرعي", "Introduction to the project of da'wah and spreading Islamic knowledge"),
              ),
              step(
                "religions",
                text("مقدمة في مشروع دراسة الأديان ومقارنة الأديان", "Introduction to the project of studying and comparing religions"),
              ),
            ],
          },
        ],
      },
      {
        id: "atheism",
        title: text("التخصص في نقد الإلحاد", "Critiquing atheism"),
        branches: [
          {
            id: "courses",
            steps: [
              step("certainty", text("مقدمة في مساق تعزيز اليقين", "Introduction to strengthening certainty"), {
                ar: [
                  "برهان الأخلاق",
                  "برهان الفطرة",
                  "كيف ظهر الدين",
                  "براهين صحة الإسلام",
                  "برهان البشارات",
                  "الإعجاز العلمي",
                  "الإعجاز التاريخي",
                  "لماذا الإسلام هو الدين الحق",
                ],
                en: [
                  "The moral argument",
                  "The argument from fitrah (innate nature)",
                  "How religion appeared",
                  "The proofs that Islam is true",
                  "The argument from the glad tidings in earlier scriptures",
                  "Scientific miracles",
                  "Historical miracles",
                  "Why Islam is the true religion",
                ],
              }),
              step("spiritual", text("مقدمة في مساق الإلحاد الروحي", "Introduction to spiritual atheism"), {
                ar: ["كهانة حديثة", "علوم العلاج بالطاقة", "سحر نوراني"],
                en: ["Modern soothsaying", "Energy-healing \"sciences\"", "\"Light\" magic"],
              }),
              step("materialist", text("مقدمة في مساق الإلحاد المادي", "Introduction to materialist atheism"), {
                ar: ["نشأة الكون", "نظرية التطور", "نشأة الحياة", "الصنع المتقن", "الوعي", "حرية الإرادة", "المخ والعقل"],
                en: [
                  "The origin of the universe",
                  "The theory of evolution",
                  "The origin of life",
                  "Precise design",
                  "Consciousness",
                  "Free will",
                  "The brain and the mind",
                ],
              }),
              step("esoteric", text("مقدمة في مساق الإلحاد الباطني", "Introduction to esoteric (hidden) atheism"), {
                ar: ["منكرو السنة", "مذاهب الهرمنيوطيقا", "الشحرورية", "إخراج النص عن معناه", "فصل المفسِّر عن النص"],
                en: [
                  "Sunnah deniers",
                  "Hermeneutic schools",
                  "Shahrour's school",
                  "Taking the text away from its meaning",
                  "Separating the interpreter from the text",
                ],
              }),
              step("existential", text("مقدمة في مساق الإلحاد الوجودي «الإنسان أولًا»", "Introduction to existential atheism: \"man first\""), {
                ar: [
                  "النسوية",
                  "الدين الإبراهيمي",
                  "العلمانية",
                  "الكمايتة",
                  "الإنسانوية (الهيومانيزم)",
                  "التطبيع مع المساكنة",
                  "المثلية الجنسية",
                  "أجندات الجندر",
                ],
                en: [
                  "Feminism",
                  "The \"Abrahamic religion\"",
                  "Secularism",
                  "Kemetism",
                  "Humanism",
                  "Normalizing cohabitation",
                  "Homosexuality",
                  "Gender agendas",
                ],
              }),
              step("doubts", text("مقدمة في مساق الرد على أشهر شبهات الملحدين", "Introduction to answering atheists' best-known claims"), {
                ar: ["الشر", "الحدود", "السبي", "السريانية", "الجهاد", "وغيرها"],
                en: ["Evil", "The hudud punishments", "Captives of war", "The Syriac theory", "Jihad", "and more"],
              }),
              step(
                "pseudo-atheism",
                text(
                  "مقدمة في مساق السودو إلحاد أو توهّم الإلحاد «الوسواس القهري»",
                  "Introduction to pseudo-atheism, or imagined atheism: \"obsessive-compulsive doubts\"",
                ),
                {
                  ar: ["كيف نوقف ردّ الفعل القهري المبني على الوسواس", "كيف أتحوّل إلى إنسان طبيعي"],
                  en: ["How to stop the compulsive reaction built on obsessive doubts", "How to become a normal person again"],
                },
              ),
            ],
          },
        ],
      },
      {
        id: "tech",
        title: text("التخصص التقني", "Technology"),
        branches: [
          {
            id: "fields",
            steps: [
              // A no-break space keeps "(Software Engineering)" on one line: split, the brackets turn around in Arabic.
              step("software-engineering", text("مقدمة في هندسة البرمجيات (Software Engineering)", "Introduction to software engineering")),
              step("cybersecurity", text("مقدمة في الأمن السيبراني (Cybersecurity)", "Introduction to cybersecurity")),
              step("devops", text("مقدمة في DevOps", "Introduction to DevOps")),
              step("ai", text("مقدمة في الذكاء الاصطناعي (AI)", "Introduction to artificial intelligence (AI)")),
              step("marketing", text("مقدمة في التسويق (Marketing)", "Introduction to marketing")),
            ],
          },
        ],
      },
    ],
  },
];

/** The series of the foundation stage in Islamic knowledge: the certificate comes once all of them are done. */
export const shariaFoundationSteps: CurriculumStep[] = curriculum
  .flatMap((stage) => (stage.id === "foundation" ? stage.columns : []))
  .filter((column) => column.id === "sharia")
  .flatMap((column) => column.branches.flatMap((branch) => branch.steps));
