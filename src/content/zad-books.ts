import type { EntertainmentCategory, Localized, RecommendedBook } from "./types";

// Zad Academy's book series («سلسلة زاد العلمية»): four levels, each with one book in each of seven subjects. Shown on
// the books page (owner, 2026-11-28). Contents from Zad's curriculum page and the
// books' tables of contents. The books are «جميع الحقوق محفوظة»; Zad Academy allowed us in writing (2026-11-12) to offer
// them free for learning, credited, with a link to enroll at Zad, never sold, translated or printed. The files, on the darislamtech Google Drive:
// Arabic, the published first edition; English, Zad Group's English edition (both from archive.org).

const text = (ar: string, en: string): Localized => ({ ar, en });

type ZadBook = {
  id: (typeof subjectOrder)[number];
  title: Localized;
  contents: Localized;
  file: RecommendedBook["file"];
};

const levelNames = [
  text("المستوى الأول", "Level one"),
  text("المستوى الثاني", "Level two"),
  text("المستوى الثالث", "Level three"),
  text("المستوى الرابع", "Level four"),
];

const aqeedah = text("العقيدة", "Creed (Aqeedah)");
const seerah = text("السيرة النبوية", "The Prophet's biography (Seerah)");
const fiqh = text("الفقه", "Jurisprudence (Fiqh)");
const tafsir = text("التفسير", "Quran exegesis (Tafsir)");
const hadith = text("الحديث", "Hadith");
const tarbiyah = text("التربية الإسلامية", "Islamic character (Tarbiyah)");
const arabic = text("اللغة العربية", "Arabic language");

// A book on the darislamtech Google Drive: read in Drive's viewer, or download straight to the device.
const drive = (id: string) => ({
  read: `https://drive.google.com/file/d/${id}/view`,
  download: `https://drive.google.com/uc?export=download&id=${id}`,
});

// Each book's cover, the first page of its file in each language's edition, in public/ (level counted from 1).
const cover = (level: number, id: ZadBook["id"]) =>
  text(`/entertainment/books/zad/level-${level}-${id}-ar.jpg`, `/entertainment/books/zad/level-${level}-${id}-en.jpg`);

// Each level's books are read in our order of the subjects (the owner's choice), not Zad's.
const subjectOrder = ["aqeedah", "fiqh", "tarbiyah", "hadith", "seerah", "tafsir", "arabic"] as const;

const zadLevels: ZadBook[][] = [
  [
    {
      id: "aqeedah",
      title: aqeedah,
      file: { ar: drive("1TrGbgk0jCSEHH2aOpkLVDuNC2Z9PI4fm"), en: drive("1hsldTyURBF7m3DB_cWR4Cw8iD6Bp7YL5") },
      contents: text(
        "معنى العقيدة وأهميتها، والتوحيد وأركانه وأقسامه، وتوحيد الربوبية، وأدلة وجود الله.",
        "What creed is and why it matters; tawheed, its pillars and kinds; the oneness of Lordship; proofs of Allah's existence.",
      ),
    },
    {
      id: "seerah",
      title: seerah,
      file: { ar: drive("1n7JX-1iMQ8ZmnMfNOW9EbxrGLo3ffTdX"), en: drive("1kQVVlmdAb3b-1mObgnJgQRBakP-kEZIL") },
      contents: text(
        "نسبه ومولده ونشأته ﷺ، والعهد المكي، والعهد المدني، والغزوات، وفتح مكة، وحجه، ووفاته ﷺ.",
        "His lineage, birth and upbringing ﷺ; the Makkan period; the Madinan period; the battles; the conquest of Makkah; his Hajj; his death ﷺ.",
      ),
    },
    {
      id: "fiqh",
      title: fiqh,
      file: { ar: drive("1z7wLlCSjVkCg5NX1wfABlObCnu80MMS3"), en: drive("1u8QL2ciMcMDBZ0nX77B22VerLpprl-MP") },
      contents: text("الطهارة والمياه، والحيض والنفاس، والصلاة.", "Purification and water; menstruation and postnatal bleeding; prayer."),
    },
    {
      id: "tafsir",
      title: tafsir,
      file: { ar: drive("1nEcbPf00AlXNDJdB1T8nxdSKRlxyYcfo"), en: drive("1QMXSzjbbnmRdIsKHjqkN5qAxnn_zkjdx") },
      contents: text(
        "مدخل إلى علم التفسير، وتفسير سورة الفاتحة، وآية الكرسي، وخواتيم سورة البقرة.",
        "An introduction to tafsir; Surat al-Fatihah; Ayat al-Kursi; the closing verses of Surat al-Baqarah.",
      ),
    },
    {
      id: "hadith",
      title: hadith,
      file: { ar: drive("1qklfktH6sYspeG0TRR8RDrAwxcJF-FWf"), en: drive("1mcQnl9a7q3WM2fNbNW3g7qdJVj3A5zB2") },
      contents: text(
        "شرح 21 حديثًا، منها: «بُني الإسلام على خمس»، وحديث جبريل «أخبرني عن الإسلام»، و«إنما الأعمال بالنيات»، و«الإيمان بضع وستون شعبة»، و«المؤمن القوي خير».",
        "21 hadiths explained, among them “Islam is built on five”, the hadith of Jibril, “Actions are by intentions”, “Faith has sixty-odd branches” and “The strong believer is better”.",
      ),
    },
    {
      id: "tarbiyah",
      title: tarbiyah,
      file: { ar: drive("1GmE9_36sQWblls_hHURotE0LcFf9I21O"), en: drive("1eYMK3dqwXqlOmoK0eOO40xwHsMMTJa2f") },
      contents: text(
        "الحقوق: حق الله، وحق النبي ﷺ، والصحابة، والعلماء، والوالدين، والأبناء، والزوجين، والأرحام، والجار، والضيف، والراعي والرعية.",
        "Rights: of Allah, of the Prophet ﷺ, the Companions, scholars, parents, children, spouses, relatives, neighbours, guests, and rulers and the ruled.",
      ),
    },
    {
      id: "arabic",
      title: arabic,
      file: { ar: drive("1qKXwdF1TwD_okGt5ojPQMJnm-uRvTxL6"), en: drive("1pQj2-2znzDUR9Ih7T80kt_5Zsoh1eumm") },
      contents: text(
        "مدخل إلى النحو، وأقسام الكلام، والإعراب والبناء، والمثنى، وجمع المذكر السالم، وجمع التكسير، والأسماء الخمسة، والأفعال الخمسة.",
        "An introduction to grammar; parts of speech; declension and fixed endings; the dual; sound masculine and broken plurals; the five nouns; the five verbs.",
      ),
    },
  ],
  [
    {
      id: "aqeedah",
      title: aqeedah,
      file: { ar: drive("1dvaSxENLZYZeRX1ToCaWNKoWJ8K8I91A"), en: drive("1dkifdjcCRg1upwvE_esSehVGMjVFX_Nm") },
      contents: text(
        "توحيد الألوهية، وتوحيد الأسماء والصفات وقواعده، والعبادة وأركانها وشروطها.",
        "The oneness of worship; the oneness of Allah's names and attributes and its rules; worship, its pillars and conditions.",
      ),
    },
    {
      id: "seerah",
      title: seerah,
      file: { ar: drive("1xgI6T6TNRIXrxmRXWtflGLDTsXhOC2Ql"), en: drive("1-pAO4Sue9sxz--kv4thrKEpan6Nysdur") },
      contents: text(
        "الشمائل النبوية: خِلقته ﷺ، ولباسه، ومشيته، وأكله، وكلامه، ونومه، وعبادته، وتواضعه، وأخلاقه.",
        "His features and manners ﷺ: appearance, clothing, walk, eating, speech, sleep, worship, humility and character.",
      ),
    },
    {
      id: "fiqh",
      title: fiqh,
      file: { ar: drive("1c_uiJ6g0vlgoU5ccUlP9NaKYSueYi7MJ"), en: drive("1ElOI1b5grmQ4QCi6vilusvDic5gcdw1O") },
      contents: text("تتمة أحكام الصلاة، والزكاة.", "The rest of prayer; zakat."),
    },
    {
      id: "tafsir",
      title: tafsir,
      file: { ar: drive("13FdW0ORoaAvehcYVHI8gucf39e7JdweP"), en: drive("1-q6EyfrTPttDHrzwdb39-wgBWZvvE8pb") },
      contents: text(
        "تفسير سور: النبأ، والنازعات، وعبس، والتكوير، والانفطار، والمطففين.",
        "Surahs an-Naba', an-Nazi'at, 'Abasa, at-Takwir, al-Infitar and al-Mutaffifin.",
      ),
    },
    {
      id: "hadith",
      title: hadith,
      file: { ar: drive("172jPb1hf9VuYXutMVKDyKWvIzeS_2ezP"), en: drive("1fXlQosEQrHLqNvvpjc77gRGzHZahGTPo") },
      contents: text(
        "شرح 21 حديثًا، منها: «من عادى لي وليًا»، و«كن في الدنيا كأنك غريب»، و«حُفّت الجنة بالمكاره»، و«ازهد في الدنيا يحبك الله».",
        "21 hadiths explained, among them “Whoever shows enmity to an ally of Mine”, “Be in this world as a stranger”, “Paradise is surrounded by hardships” and “Renounce the world and Allah will love you”.",
      ),
    },
    {
      id: "tarbiyah",
      title: tarbiyah,
      file: { ar: drive("1o-BfjNHDlGoVMZS310DwHDx9LoEon5Ll"), en: drive("1PMem-lV1zwFgNOrxQqQB416ROC5aSLo7") },
      contents: text(
        "أعمال القلوب: الإخلاص، والتقوى، والخوف، والرجاء، والمحبة، والصبر، والشكر، والورع، والرضا، والتفكر، والمحاسبة، والتوكل.",
        "Deeds of the heart: sincerity, piety, fear, hope, love, patience, gratitude, scrupulousness, contentment, reflection, self-accounting and trust in Allah.",
      ),
    },
    {
      id: "arabic",
      title: arabic,
      file: { ar: drive("1eOMEPVjIMakCOErtnP4qa88eq14vnxMd"), en: drive("1HpMlDl6aJhvqJlU0mxyWXDdC8WJiGFHZ") },
      contents: text(
        "النكرة والمعرفة، والمبتدأ والخبر، وكان وأخواتها، وكاد وأخواتها، وإنّ وأخواتها، ولا النافية للجنس، والأفعال.",
        "Indefinite and definite nouns; subject and predicate; kana, kada and inna and their sisters; the la of absolute negation; verbs.",
      ),
    },
  ],
  [
    {
      id: "aqeedah",
      title: aqeedah,
      file: { ar: drive("117ZK2zuVD3r7y0VimI6pRZ5sFMVq4R_w"), en: drive("1Is7-jzTORy7mANup0VUPkAEBBLJHNhQT") },
      contents: text(
        "الإيمان بالملائكة والكتب والرسل واليوم الآخر والقدر، ونواقض التوحيد، وأنواع الكفر والشرك، والتوسل، والإلحاد.",
        "Belief in the angels, books, messengers, the Last Day and divine decree; what nullifies tawheed; kinds of disbelief and shirk; tawassul; atheism.",
      ),
    },
    {
      id: "seerah",
      title: seerah,
      file: { ar: drive("1pU92vPA3aQ_G7Vo0K4Luk7oWGNSXexEY"), en: drive("1huz42HpGIy-swws91zG60LpoHXkWYLbi") },
      contents: text(
        "تعاملاته ﷺ: مع زوجاته، وأقاربه، وجيرانه، وخدمه، والفقراء والأغنياء، وغير المسلمين، والعصاة، والنساء، والكبار، والأطفال.",
        "How he ﷺ treated his wives, relatives, neighbours, servants, the poor and the rich, non-Muslims, sinners, women, the elderly and children.",
      ),
    },
    {
      id: "fiqh",
      title: fiqh,
      file: { ar: drive("1R8Hty7-lHwGXReafbRuWV9fW3kHjlDvB"), en: drive("1dlcblXoMIxfcZPYvmEGxsr1kb84g64SG") },
      contents: text("الصيام، والحج والعمرة.", "Fasting; Hajj and Umrah."),
    },
    {
      id: "tafsir",
      title: tafsir,
      file: { ar: drive("1jNg0XymhXtqAM8tNIYfGDYkae9wzJMWk"), en: drive("1E0Sx_yqqUBIIwr2K1eNjFuGzy505KXVf") },
      contents: text("تفسير السور من الانشقاق إلى الضحى.", "The surahs from al-Inshiqaq to ad-Duha."),
    },
    {
      id: "hadith",
      title: hadith,
      file: { ar: drive("1M_IEejLN703Nf3Ecf6IgzFob0y1Zbzhi"), en: drive("1-b5ONJowuy1Mr1Vbhge8S-qSzGVnSbpr") },
      contents: text(
        "شرح 20 حديثًا، منها: «إن الحلال بيّن»، و«ما نهيتكم عنه فاجتنبوه»، و«يا غلام إني أعلمك كلمات»، و«اتق الله حيثما كنت».",
        "20 hadiths explained, among them “The lawful is clear”, “What I forbid you, avoid”, “Young man, I will teach you some words” and “Fear Allah wherever you are”.",
      ),
    },
    {
      id: "tarbiyah",
      title: tarbiyah,
      file: { ar: drive("1qAtkJd5eC3OKDAbZI98-J1nerNp1zhjX"), en: drive("1cgqASMKj6Aam5lSxPI3SmSh-gZ5C8AcW") },
      contents: text(
        "الآداب الشرعية: مع الله ورسوله ﷺ، وآداب الطعام والشراب، والبيت، والطريق، والكلام، وعيادة المريض، والمساجد، والدعاء.",
        "Islamic manners: with Allah and His Messenger ﷺ, and of eating and drinking, the home, the road, speech, visiting the sick, mosques and supplication.",
      ),
    },
    {
      id: "arabic",
      title: arabic,
      file: { ar: drive("1sK_74TG_pFX27ugASixkZUIdmnsWZISw"), en: drive("1PFv3KM4_Ti19U4CeQUepvPgaMgQd6UaZ") },
      contents: text(
        "الفاعل، ونائب الفاعل، والمفاعيل، والاستثناء، والحال، والتمييز، وحروف الجر، والإضافة.",
        "The subject of a verb; the deputy subject; the objects; exception; the circumstantial; specification; prepositions; the construct.",
      ),
    },
  ],
  [
    {
      id: "aqeedah",
      title: aqeedah,
      file: { ar: drive("1AXu2FoYQt5mmXF1IFshNNZN1WNPU5uwn"), en: drive("1FrDiJtuaUB_iKEr1FeITuye4mBbXLAN2") },
      contents: text(
        "البدعة وضوابطها، والتكفير وضوابطه، وأشراط الساعة، والصحابة وآل البيت، والأولياء وكراماتهم، والشفاعة.",
        "Innovation and its criteria; declaring disbelief and its conditions; the signs of the Hour; the Companions and the Prophet's family; Allah's allies (awliya') and their karamat (wonders); intercession.",
      ),
    },
    {
      id: "seerah",
      title: seerah,
      file: { ar: drive("11QgTqGvTimfjun-J4f7lZpalmvaZXur2"), en: drive("1epZyOEJMOxJIqGJjax9qbWi9dLOevPtn") },
      contents: text(
        "أحواله ﷺ: كلامه، وما يحب وما يكره، وبكاؤه، وضحكه، وغضبه، وفرحه، وحزنه، وعتابه.",
        "His states ﷺ: his speech, what he loved and disliked, his weeping, laughter, anger, joy, sadness and reproach.",
      ),
    },
    {
      id: "fiqh",
      title: fiqh,
      file: { ar: drive("1r6PVA_h67vmRtEU9bXtlgOGvFWTi8koi"), en: drive("19XWmjapSI--q8kgENOGxYc0XvTXL38WD") },
      contents: text(
        "البيع وأحكامه، والإجارة، والنكاح، والطلاق، والأيمان والنذور، والأطعمة.",
        "Sales and their rulings; hire; marriage; divorce; oaths and vows; food.",
      ),
    },
    {
      id: "tafsir",
      title: tafsir,
      file: { ar: drive("1k_4dpBg68ZvwCJXsQxCYjEapelOE5JZJ"), en: drive("1tX8TOIxihsI45GtaegAKPMYUAguuL9ED") },
      contents: text("تفسير السور من الشرح إلى الناس.", "The surahs from ash-Sharh to an-Nas."),
    },
    {
      id: "hadith",
      title: hadith,
      file: { ar: drive("1Ex9nH8-fRpLh3NaLVgncAAnSdzwP-C-c"), en: drive("1iN4onGoV3M4axcKxK58ieD4SuKyEgN2A") },
      contents: text(
        "شرح 20 حديثًا، منها: «الدين النصيحة»، و«البر حسن الخلق»، و«من رأى منكم منكرًا فليغيّره»، و«لو يُعطى الناس بدعواهم».",
        "20 hadiths explained, among them “Religion is sincere advice”, “Righteousness is good character”, “Whoever sees a wrong, let him change it” and “If people were given what they claim”.",
      ),
    },
    {
      id: "tarbiyah",
      title: tarbiyah,
      file: { ar: drive("1PZX_G2NoWl96cE5HrHTXsa2BMZfbxoRe"), en: drive("1xwfBArPrtKZsCsFK9MTECAY4wBjD5iQi") },
      contents: text(
        "أمراض القلوب وعلاجها: الغفلة، واتباع الهوى، وحب الدنيا، والكِبر، والحسد، وغيرها، وقواعد معرفتها، وأهمية التوبة.",
        "Diseases of the heart and their cure (heedlessness, following desires, love of this world, arrogance, envy and others), how to recognise them, and the importance of repentance.",
      ),
    },
    {
      id: "arabic",
      title: arabic,
      file: { ar: drive("1NJkzwi9S07Ywy0H0kLx1zUB8OCGJyC6b"), en: drive("1lX1xD_mzAjb8hIyrZT--iOAaTyw6Pc_S") },
      contents: text(
        "التعجب، واسم التفضيل، وصيغ المدح والذم، والتوابع، والنداء، وإعراب الفعل المضارع، وأسلوب الشرط.",
        "Exclamation; the elative; praise and blame; followers; the vocative; the present tense's endings; conditionals.",
      ),
    },
  ],
];

export const zadBooks: EntertainmentCategory<RecommendedBook> = {
  id: "zad",
  title: text("سلسلة زاد العلمية", "Zad Academy's book series"),
  note: text(
    "الكتب متاحة هنا بإذن من أكاديمية زاد، مجانًا وللاستفادة العلمية فقط: لا تُباع ولا تُترجم ولا تُطبع. ولدراستها مع زاد نفسها سنتين، بمحاضرات وشهادة:",
    "The books are offered here with Zad Academy's permission, free and for learning only: they may not be sold, translated or printed. To study them with Zad over two years, with lectures and a certificate:",
  ),
  noteLink: {
    label: text("سجّل في أكاديمية زاد", "Enroll at Zad Academy"),
    url: text("https://zad-academy.com/ar", "https://zad-academy.com/en"),
  },
  // Level by level, each level's books in our order of the subjects; the title names the subject and the level.
  items: zadLevels.flatMap((books, index) =>
    books
      .toSorted((a, b) => subjectOrder.indexOf(a.id) - subjectOrder.indexOf(b.id))
      .map((book) => ({
        title: text(`${book.title.ar} — ${levelNames[index].ar}`, `${book.title.en} — ${levelNames[index].en}`),
        author: text("أكاديمية زاد", "Zad Academy"),
        about: book.contents,
        file: book.file,
        cover: cover(index + 1, book.id),
      })),
  ),
};
