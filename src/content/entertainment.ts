import { siteConfig } from "@/config/site";
import type { EntertainmentGroup, RecommendedChannel } from "./types";
import { zadBooks } from "./zad-books";

// Our own channel, listed in both groups (Islamic and tech): one entry used in both places.
const ourChannel: RecommendedChannel = {
  url: siteConfig.youtubeChannel,
  name: "دار الاسلام و التقنية - Dar Islam & Technology",
};

// Recommendations for the Entertainment pages (the videos page's «الكل» tab shows all the videos together). Each group is a tab; videos,
// channels and books each have their own categories under it. Videos: a YouTube link and when we added it (title,
// thumbnail and views are fetched). Channels: link and the name as written on the channel (name and picture are
// fetched). Books: title and cover (author for Islamic books only). The first group is the one shown by default. How to
// add each: docs/content.md.
export const entertainmentGroups: EntertainmentGroup[] = [
  {
    id: "cultural",
    title: { ar: "محتوى ديني", en: "Islamic content" },
    videos: [
      {
        id: "music",
        title: { ar: "الموسيقى والأغاني", en: "Music and songs" },
        items: [
          { url: "https://www.youtube.com/watch?v=S9QMNG9Lt9I", added: "2026-11-05T21:40" },
          { url: "https://www.youtube.com/watch?v=G7PyaAorVHE", added: "2026-11-05T21:41" },
        ],
      },
      {
        id: "kpop",
        title: { ar: "فرق K-pop وBTS", en: "K-pop bands and BTS" },
        items: [
          { url: "https://www.youtube.com/watch?v=xhBMQKo5wDc", added: "2026-11-05T21:43" },
          { url: "https://www.youtube.com/watch?v=DgVo0HqJtgM", added: "2026-11-05T21:44" },
          { url: "https://www.youtube.com/watch?v=KZQlfUGoky8", added: "2026-11-05T21:50" },
          { url: "https://www.youtube.com/watch?v=DfAuJSQu3pI", added: "2026-11-06T01:20" },
        ],
      },
      {
        id: "quran-reflections",
        title: { ar: "تدبرات قرآنية", en: "Quranic reflections" },
        items: [
          { url: "https://www.youtube.com/watch?v=s0-kPcacIcw", added: "2026-11-06T18:21" },
        ],
      },
      {
        id: "nasheeds",
        title: { ar: "أناشيد وابتهالات", en: "Nasheeds and devotional chants" },
        items: [
          { url: "https://www.youtube.com/watch?v=bXATUAGDNuM", added: "2026-11-06T18:10" },
          { url: "https://www.youtube.com/watch?v=x4yQdbPidhE", added: "2026-11-06T18:15" },
          { url: "https://www.youtube.com/watch?v=_-CBrlKxz9k", added: "2026-11-06T18:16" },
        ],
      },
      {
        id: "asceticism",
        title: { ar: "الزهد وحقيقة الدنيا", en: "Asceticism and the truth about this world" },
        items: [
          { url: "https://www.youtube.com/watch?v=TWgFmxN0TGE", added: "2026-11-06T18:25" },
          { url: "https://www.youtube.com/watch?v=akKm9tZo7yI", added: "2026-11-06T18:28" },
          { url: "https://www.youtube.com/watch?v=Ss6cVO9c_aY", added: "2026-11-07T23:22" },
          { url: "https://www.youtube.com/watch?v=DUjjlMMD9g0", added: "2026-11-07T23:23" },
        ],
      },
      {
        id: "islamic-studies",
        title: { ar: "طلب العلم الشرعي", en: "Studying Islamic knowledge" },
        items: [
          { url: "https://www.youtube.com/watch?v=K9m35qrKtTE", added: "2026-11-06T18:26" },
        ],
      },
      {
        id: "family",
        title: { ar: "الأسرة والمجتمع", en: "Family and society" },
        items: [
          { url: "https://www.youtube.com/watch?v=pm1PRg-_q5g", added: "2026-11-06T18:20" },
          { url: "https://www.youtube.com/watch?v=SoNssPRyQTE", added: "2026-11-06T18:23" },
        ],
      },
      {
        id: "doubts",
        title: { ar: "الإلحاد والرد على الشبهات", en: "Atheism and answering doubts" },
        items: [
          { url: "https://www.youtube.com/watch?v=LquO5LWcf6Y", added: "2026-11-06T18:22" },
          { url: "https://www.youtube.com/watch?v=3WVIycBGRRE", added: "2026-11-06T18:24" },
          { url: "https://www.youtube.com/watch?v=eaW10GIWIpQ", added: "2026-11-09T13:32" },
        ],
      },
      {
        id: "debates",
        title: { ar: "المناظرات والبثوث", en: "Debates and livestreams" },
        items: [
          { url: "https://www.youtube.com/watch?v=Jfl9kguMZj4", added: "2026-11-09T13:33" },
          { url: "https://www.youtube.com/watch?v=huPMNLlXFNg", added: "2026-11-09T13:33" },
        ],
      },
      {
        id: "feminism",
        title: { ar: "النسوية", en: "Feminism" },
        items: [
          { url: "https://www.youtube.com/watch?v=BlLAcYrMR5M", added: "2026-11-06T01:10" },
          { url: "https://www.youtube.com/watch?v=cnjq7I7yMoY", added: "2026-11-06T01:11" },
          { url: "https://www.youtube.com/watch?v=iHvae7hb_q0", added: "2026-11-06T01:12" },
          { url: "https://www.youtube.com/watch?v=_EQpPmK-3jE", added: "2026-11-06T01:21" },
        ],
      },
      {
        id: "podcasts",
        title: { ar: "بودكاست", en: "Podcasts" },
        items: [
          { url: "https://www.youtube.com/watch?v=pIVlYDFQc6o", added: "2026-11-08T12:15" },
          { url: "https://www.youtube.com/watch?v=TGUsvlJIXXw", added: "2026-11-09T13:40" },
        ],
      },
      {
        // Only for a video whose topic itself is unclear; a clear topic with no category gets a new category (owner's rule).
        id: "misc",
        title: { ar: "منوعات", en: "Miscellaneous" },
        items: [
          { url: "https://www.youtube.com/watch?v=F6E1mFIZC0o", added: "2026-11-08T12:35" },
        ],
      },
    ],
    channels: [
      {
        id: "doubts",
        title: { ar: "الإلحاد والرد على الشبهات", en: "Atheism and answering doubts" },
        items: [
          { url: "https://www.youtube.com/@Dr.Haitham_Talaat", name: "د. هيثم طلعت Dr. Haitham Talaat" },
          { url: "https://www.youtube.com/@abdullahrushdy", name: "abdullah rushdy-عبدالله رشدي" },
          { url: "https://www.youtube.com/@mo7amed-al5zragy", name: "محمد الخزرجي (أبوسفيان)" },
          { url: "https://www.youtube.com/@amrnoureldeen", name: "عمرو نور الدين Amr Nour ELdeen" },
          { url: "https://www.youtube.com/@albhbhany", name: "البحبحاني" },
          { url: "https://www.youtube.com/@AntiShubohat", name: "قناة مكافح الشبهات" },
        ],
      },
      {
        id: "islamic-thought",
        title: { ar: "الفكر والوعي الإسلامي", en: "Islamic thought and awareness" },
        items: [
          { url: "https://www.youtube.com/@eyadqunaibi", name: "الدكتور إياد قنيبي - القناة الرسمية" },
          { url: "https://www.youtube.com/@fedaaadeen", name: "Fedaadeen فداءالدين" },
          { url: "https://www.youtube.com/@مؤسسةوعي", name: "مؤسسة وعي" },
          { url: "https://www.youtube.com/@Dr.Ibrahem_Emam", name: "Ibrahim Emam - الساخر الهادف" },
          { url: "https://www.youtube.com/@marwan7egazy", name: "Marwan Hegazy - مروان حجازي" },
          { url: "https://www.youtube.com/@yuosef_jo", name: "YUOSEF JO" },
          { url: "https://www.youtube.com/@GhanayemShorts", name: "محمد غنايم Plus" },
          ourChannel,
        ],
      },
      {
        id: "sermons",
        title: { ar: "دروس ومواعظ", en: "Lessons and sermons" },
        items: [
          { url: "https://www.youtube.com/@amgad_samir", name: "أمجد سمير" },
          { url: "https://www.youtube.com/@Fayezalkandary", name: "فايز الكندري | Fayez Alkandary" },
          { url: "https://www.youtube.com/@3laaHamed", name: "Alaa Hamed - علاء حامد" },
        ],
      },
      {
        id: "comparative-religion",
        title: { ar: "المناظرات والبثوث", en: "Debates and livestreams" },
        items: [
          { url: "https://www.youtube.com/@waleedismail1", name: "وليد إسماعيل الدافع" },
          { url: "https://www.youtube.com/@RamyEissa", name: "رامي عيسى ( للمهتدين )" },
          { url: "https://www.youtube.com/@mo3az3lian", name: "moaz alian معاذ عليان" },
          { url: "https://www.youtube.com/@hishamsedqialibrashi", name: "هشام صدقي الإبراشي" },
          { url: "https://www.youtube.com/@Albyyinah", name: "قناة البينة لمقارنة الأديان والرد على الشبهات" },
        ],
      },
      {
        id: "quran",
        title: { ar: "القرآن الكريم وحفظه", en: "The Quran and memorizing it" },
        items: [{ url: "https://www.youtube.com/@y.salama", name: "ياسر سلامة - Yasser Salama" }],
      },
      {
        id: "islamic-studies",
        title: { ar: "طلب العلم الشرعي", en: "Studying Islamic knowledge" },
        items: [{ url: "https://www.youtube.com/@AcademyZAD", name: "برنامج أكاديمية زاد - Zad academy" }],
      },
    ],
    books: [
      zadBooks,
      {
        id: "tafsir",
        title: { ar: "تفسير القرآن الكريم", en: "Quran exegesis (tafsir)" },
        items: [
          { title: "تفسير السعدي", author: "عبد الرحمن بن ناصر السعدي" },
          { title: "تفسير ابن كثير", author: "ابن كثير" },
          { title: "تفسير الطبري", author: "ابن جرير الطبري" },
        ],
      },
      {
        id: "hadith",
        title: { ar: "الحديث النبوي", en: "Hadith" },
        items: [
          { title: "صحيح البخاري", author: "الإمام البخاري" },
          { title: "صحيح مسلم", author: "الإمام مسلم" },
        ],
      },
      {
        id: "purification",
        title: { ar: "تزكية النفس", en: "Purifying the soul" },
        items: [{ title: "الداء والدواء", author: "ابن قيم الجوزية" }],
      },
      {
        id: "doubts",
        title: { ar: "الإلحاد والرد على الشبهات", en: "Atheism and answering doubts" },
        items: [{ title: "بصائر", author: "د. هيثم طلعت" }],
      },
    ],
    // Outside series we recommend (owner, 2026-11-28), each with a line on what it covers.
    playlists: [
      {
        id: "dawah",
        title: { ar: "دعوة غير المسلمين", en: "Inviting non-Muslims to Islam" },
        items: [
          {
            // دعوة تك: the whole series «دورة الدعوة علي تيك توك».
            url: "https://www.youtube.com/watch?v=WpLXtAmIpo4&list=PLU5S-DONgsA4",
            about: {
              ar: "دورة كاملة في الدعوة إلى الإسلام على تيك توك، من قناة دعوة تك.",
              en: "A full course on calling people to Islam on TikTok, from the Da'wah Tech channel.",
            },
          },
          {
            // هشام صدقي الإبراشي (بودكاست ربوة), the series «مدخل الى دعوة الوثنيين بغرب إفريقيا».
            url: "https://www.youtube.com/playlist?list=PL_Og7SMq1nHA5z-z3NiSwBPzO1GOi0lge",
            about: {
              ar: "مدخل إلى دعوة الوثنيين والتعريف بغرب إفريقيا وأهلها وأديانها، مع د. هشام صدقي الإبراشي في بودكاست ربوة.",
              en: "An introduction to calling pagans to Islam, and to West Africa, its peoples and religions, with Dr. Hisham Sedki El-Ebrashy on the Rabwa podcast.",
            },
          },
          {
            // دعوة تك: the series that are not already inside «دورة الدعوة علي تيك توك».
            url: "https://www.youtube.com/playlist?list=PLcB1MiLrdnA8",
            about: {
              ar: "تحفيز لكل من يدعو إلى الإسلام، ومنها «القواعد العشر في دعوة غير المسلمين» للشيخ وليد السحيباني، والدعوة من الهاتف بدون لغة.",
              en: "Motivation for anyone calling people to Islam, including Shaykh Waleed Al-Suhaibani's «ten rules for calling non-Muslims», and calling from your phone without a foreign language.",
            },
          },
          {
            url: "https://www.youtube.com/playlist?list=PLIA-l_D5M6HM",
            about: {
              ar: "مقاطع قصيرة لمن أسلموا عن طريق الدعوة على تيك توك: ثمار حقيقية تشجّعك على البدء.",
              en: "Short clips of people who embraced Islam through da'wah on TikTok: real results to encourage you to start.",
            },
          },
          {
            url: "https://www.youtube.com/playlist?list=PLVkFnp3FuWak",
            about: {
              ar: "شرح تطبيق «خزينة الداعية» للدعاة المحاورين والمعلمين.",
              en: "A walkthrough of the «Khazinat Al-Da'iyah» app for those who call to Islam, debate and teach.",
            },
          },
        ],
      },
      {
        id: "doubts",
        title: { ar: "الإلحاد والرد على الشبهات", en: "Atheism and answering doubts" },
        items: [
          {
            url: "https://www.youtube.com/playlist?list=PL56IcDjrf3YJr__TEOJ2UOv3jCzht1_yc",
            about: {
              ar: "سلسلة د. إياد قنيبي لترسيخ اليقين بالله وبالإسلام والرد على الشبهات: الفطرة، وأدلة وجود الله من العقل والعلم، وأخلاق الإلحاد، ونقد نظرية التطور، والتفكير الناقد.",
              en: "Dr. Eyad Qunaibi's series to build certainty in Allah and Islam and answer doubts: the innate nature (fitrah), the rational and scientific proofs of Allah's existence, atheism's morals, a critique of evolution, and critical thinking.",
            },
          },
          {
            url: "https://www.youtube.com/playlist?list=PLNZ5dcsJaeJ3uqnYiF0hnp7Q3a31j3pim",
            about: {
              ar: "برنامج د. هيثم طلعت على قناة البينة: نشأة الإلحاد وعقيدة الملحد، ومشكلة الشر، والوعي، والمعايرة الدقيقة للكون، وخرافة الأكوان المتعددة، ولماذا الإسلام، والرد على أشهر شبهات الملحدين.",
              en: "Dr. Haitham Talaat's program on Al-Bayyinah: the origins of atheism and the atheist's creed, the problem of evil, consciousness, the fine-tuning of the universe, the multiverse myth, why Islam, and answers to atheists' best-known claims.",
            },
          },
        ],
      },
      {
        id: "religions",
        title: { ar: "مقارنة الأديان", en: "Comparative religion" },
        items: [
          {
            url: "https://www.youtube.com/playlist?list=PLNZ5dcsJaeJ0hknrf6xWDtd4mCC8doOPs",
            about: {
              ar: "دروس منهجية مبسّطة عن النصرانية والكتاب المقدس مع أ. أحمد سبيع: مصطلحات أساسية، وأسفار التوراة والأنبياء، والأناجيل، والنص الماسوري والترجمة السبعينية.",
              en: "Simple, methodical lessons on Christianity and the Bible with Ahmad Sobaie: key terms, the books of the Torah and the Prophets, the Gospels, the Masoretic Text and the Septuagint.",
            },
          },
          {
            url: "https://www.youtube.com/playlist?list=PLaeiqSJqUjhxbTxNIfF0gvsndy2Jlvz1L",
            about: {
              ar: "محاضرات منهجية لطلاب معهد آفاق للبناء العقدي عن الأديان الوضعية: الهندوسية، والبوذية، والجاينية والسيخية، والكونفوشية والطاوية، والشنتوية، والزرادشتية.",
              en: "Methodical lectures for the students of the Afaq Institute on the man-made religions: Hinduism, Buddhism, Jainism and Sikhism, Confucianism and Taoism, Shinto and Zoroastrianism.",
            },
          },
          {
            url: "https://www.youtube.com/playlist?list=PLZmIJBHGeCLw",
            about: {
              ar: "نقد أصول الفلسفة البوذية من خلال أصول دين الأنبياء، مع هشام صدقي الإبراشي: إثبات الصانع، والعدل الإلهي في مقابل الكرما، والبعث في مقابل التناسخ، وضرورة النبوة، وحقيقة الروح، وفقه دعوة البوذيين.",
              en: "A critique of the foundations of Buddhist philosophy through the prophets' faith, with Hisham Sedki El-Ebrashy: the Creator, divine justice versus karma, resurrection versus reincarnation, the need for prophethood, the reality of the soul, and calling Buddhists to Islam.",
            },
          },
        ],
      },
    ],
  },
  {
    id: "tech",
    title: { ar: "محتوى تقني", en: "Tech content" },
    videos: [
      {
        id: "ai-jobs",
        title: { ar: "الذكاء الاصطناعي وسوق العمل", en: "AI and the job market" },
        items: [
          { url: "https://www.youtube.com/watch?v=qNZJSUg6eBs", added: "2026-11-06T18:19" },
          { url: "https://www.youtube.com/watch?v=6nSjJB1P9g0", added: "2026-11-09T13:40" },
          { url: "https://www.youtube.com/watch?v=H83kXw65p-Y", added: "2026-11-09T13:40" },
        ],
      },
      // Videos about Claude and other AI tools from the recommended tech channels, by what they teach (Shorts left out).
      {
        id: "ai-basics",
        title: { ar: "تعلّم أدوات الذكاء الاصطناعي من الصفر", en: "Learning AI tools from scratch" },
        items: [
          { url: "https://www.youtube.com/watch?v=oz44Wp22iCU", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=ss8pLZ1BLoM", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=azy3_sBMYCM", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=zfgxi_ZS5mo", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=jWh-ZIBBcZ4", added: "2026-11-09T13:34" },
        ],
      },
      {
        id: "ai-coding",
        title: { ar: "البرمجة بالذكاء الاصطناعي", en: "Coding with AI" },
        items: [
          { url: "https://www.youtube.com/watch?v=fjJ0iM-ft-0", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=egs9TADvV2A", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=j3K_eir_5Q4", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=wbHCWzc71Sk", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=vOvs_sI86iU", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=fY5psvIHahg", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=aoMXPfLZy9s", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=l-1_-ugiEOY", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=ZlixPXX6lQI", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=VjzqRouM_UQ", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=XgfgzEQkldg", added: "2026-11-09T13:34" },
        ],
      },
      {
        id: "ai-design",
        title: { ar: "التصميم بالذكاء الاصطناعي", en: "Design with AI" },
        items: [
          { url: "https://www.youtube.com/watch?v=bvDVXBIO6EI", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=KKc_rdk28_4", added: "2026-11-09T13:34" },
        ],
      },
      {
        id: "ai-video",
        title: { ar: "المونتاج بأدوات الذكاء الاصطناعي", en: "Video editing with AI tools" },
        items: [
          { url: "https://www.youtube.com/watch?v=VmJvywPQvqE", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=Ph04YzvlySg", added: "2026-11-09T13:34" },
        ],
      },
      {
        id: "ai-productivity",
        title: { ar: "الإنتاجية بالذكاء الاصطناعي", en: "Productivity with AI" },
        items: [
          { url: "https://www.youtube.com/watch?v=QN_-quEiCwE", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=rEJYxdTpmxw", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=-JyWsHeHUyw", added: "2026-11-09T13:40" },
          { url: "https://www.youtube.com/watch?v=k6bxJsM0Qaw", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=eZfHQunaiLs", added: "2026-11-09T13:34" },
        ],
      },
      {
        id: "ai-news",
        title: { ar: "أخبار ومقارنات الذكاء الاصطناعي", en: "AI news and comparisons" },
        items: [
          { url: "https://www.youtube.com/watch?v=ZKu-iJIDp0I", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=IH0m-6sa7z4", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=B2iWpi5GPvQ", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=qZBEkkP05Vg", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=jdChMYaEI_0", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=EFhjaCxMMCM", added: "2026-11-09T13:34" },
        ],
      },
    ],
    channels: [
      {
        id: "ai-software",
        title: { ar: "الذكاء الاصطناعي وهندسة البرمجيات", en: "AI and software engineering" },
        items: [
          { url: "https://www.youtube.com/@ElzeroWebSchool", name: "Elzero Web School" },
          { url: "https://www.youtube.com/@GhareebElshaikh", name: "غريب الشيخ || Ghareeb Elshaikh" },
          { url: "https://www.youtube.com/@BashmohandesMazen", name: "Bashmohandes Mazen - بشمهندس مازن" },
          { url: "https://www.youtube.com/@yehiatech", name: "Yehia Tech يحيى تك" },
          { url: "https://www.youtube.com/@Learn_Simply", name: "اتعلم ببساطة" },
          { url: "https://www.youtube.com/@FathyAndAbusrea", name: "Fathy & Abusrea - فتحي و أبوسريع" },
          { url: "https://www.youtube.com/@SimpleArabCode", name: "Simple Arab Code" },
          { url: "https://www.youtube.com/@tarmeez", name: "أكاديمية ترميز" },
          { url: "https://www.youtube.com/@MagdyBytes", name: "أحمد مجدي - MagdyBytes" },
          { url: "https://www.youtube.com/@NagdyWP", name: "Ahmed Nagdy - أحمد نجدي" },
          { url: "https://www.youtube.com/@ArabicCompetitiveProgramming", name: "Arabic Competitive Programming" },
          ourChannel,
        ],
      },
      {
        id: "automation",
        title: { ar: "الأتمتة", en: "Automation" },
        items: [{ url: "https://www.youtube.com/@kariimnabiil", name: "Kariim Nabiil - كريم نبيل" }],
      },
      {
        id: "cybersecurity",
        title: { ar: "الأمن السيبراني", en: "Cybersecurity" },
        items: [{ url: "https://www.youtube.com/@Limbo0x01", name: "MrLimbo" }],
      },
    ],
    // Covers from Open Library (covers.openlibrary.org).
    books: [
      {
        id: "clean-code",
        title: { ar: "جودة الكود وهندسة البرمجيات", en: "Code quality and software engineering" },
        items: [
          { title: "Clean Code", cover: "/entertainment/books/clean-code.jpg" },
          { title: "Clean Architecture", cover: "/entertainment/books/clean-architecture.jpg" },
          { title: "Code Complete", cover: "/entertainment/books/code-complete.jpg" },
        ],
      },
      {
        id: "design-patterns",
        title: { ar: "أنماط التصميم والبرمجة الكائنية", en: "Design patterns and object-oriented programming" },
        items: [
          { title: "Design Patterns", cover: "/entertainment/books/design-patterns.jpg" },
          { title: "Learning Patterns", cover: "/entertainment/books/learning-patterns.jpg" },
          { title: "The Object-Oriented Thought Process", cover: "/entertainment/books/object-oriented-thought-process.jpg" },
        ],
      },
      {
        id: "algorithms",
        title: { ar: "الخوارزميات", en: "Algorithms" },
        items: [{ title: "Introduction to Algorithms", cover: "/entertainment/books/introduction-to-algorithms.jpg" }],
      },
    ],
    playlists: [],
  },
];
