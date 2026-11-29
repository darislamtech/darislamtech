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
    title: { ar: "محتوى ترفيهي تثقيفي", en: "Cultural entertainment" },
    videos: [
      {
        id: "music",
        title: { ar: "الموسيقى والأغاني", en: "Music and songs" },
        items: [
          { url: "https://www.youtube.com/watch?v=S9QMNG9Lt9I", added: "2026-11-05T21:40" },
          { url: "https://www.youtube.com/watch?v=G7PyaAorVHE", added: "2026-11-05T21:41" },
          { url: "https://www.youtube.com/watch?v=rMwhRrI3gEQ", added: "2026-11-21T06:03" },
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
        id: "anime",
        title: { ar: "الأنمي والكرتون", en: "Anime and cartoons" },
        items: [
          { url: "https://www.youtube.com/watch?v=aci1RygX5rE", added: "2026-11-21T06:08" },
          { url: "https://www.youtube.com/watch?v=Ds7dxjZXy5g", added: "2026-11-27T12:49" },
        ],
      },
      {
        id: "quran-reflections",
        title: { ar: "تدبرات قرآنية", en: "Quranic reflections" },
        items: [
          { url: "https://www.youtube.com/watch?v=s0-kPcacIcw", added: "2026-11-06T18:21" },
          { url: "https://www.youtube.com/watch?v=ZQDL4EnvL8s", added: "2026-11-22T12:31" },
          { url: "https://www.youtube.com/watch?v=nBhgNo94SKU", added: "2026-11-22T12:35" },
          { url: "https://www.youtube.com/watch?v=3ESpTmkdEaw", added: "2026-11-22T12:55" },
          { url: "https://www.youtube.com/watch?v=J65ZEsHdqrs", added: "2026-11-22T12:58" },
          { url: "https://www.youtube.com/watch?v=hXzJJ9TNj9w", added: "2026-11-27T12:40" },
          { url: "https://www.youtube.com/watch?v=FcSiLwKg5SY", added: "2026-11-27T12:41" },
          { url: "https://www.youtube.com/watch?v=StWzUyo8khU", added: "2026-11-27T12:43" },
          { url: "https://www.youtube.com/watch?v=c-ATANwS30A", added: "2026-11-27T13:00" },
          { url: "https://www.youtube.com/watch?v=O4WH9gkIMz4", added: "2026-11-27T13:01" },
        ],
      },
      {
        id: "seerah",
        title: { ar: "السيرة والتاريخ الإسلامي", en: "The Prophet's life and Islamic history" },
        items: [
          { url: "https://www.youtube.com/watch?v=vZLdvbcPyFA", added: "2026-11-27T12:47" },
          { url: "https://www.youtube.com/watch?v=RvDlkw8DT3Y", added: "2026-11-27T13:22" },
          { url: "https://www.youtube.com/watch?v=IhlDonVn0vk", added: "2026-11-27T13:23" },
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
          { url: "https://www.youtube.com/watch?v=2uXXR59GMaM", added: "2026-11-22T12:30" },
          { url: "https://www.youtube.com/watch?v=o8NaF88oxTc", added: "2026-11-22T12:32" },
          { url: "https://www.youtube.com/watch?v=HVDRrHa2Q5E", added: "2026-11-22T12:33" },
          { url: "https://www.youtube.com/watch?v=a541PcaYnm8", added: "2026-11-27T12:33" },
        ],
      },
      {
        // Same id as the books category of this name.
        id: "purification",
        title: { ar: "تزكية النفس", en: "Purifying the soul" },
        items: [
          { url: "https://www.youtube.com/watch?v=OcLJgOPbOec", added: "2026-11-22T12:34" },
          { url: "https://www.youtube.com/watch?v=xW4cHcHqRS4", added: "2026-11-22T12:37" },
          { url: "https://www.youtube.com/watch?v=_6OWmDCFgWc", added: "2026-11-22T12:39" },
          { url: "https://www.youtube.com/watch?v=8vnUS_x0-Yg", added: "2026-11-22T12:42" },
          { url: "https://www.youtube.com/watch?v=2_06IRuYYAs", added: "2026-11-22T12:43" },
          { url: "https://www.youtube.com/watch?v=x5hgT5fTXCY", added: "2026-11-22T12:44" },
          { url: "https://www.youtube.com/watch?v=Rbmd_cbICfs", added: "2026-11-22T12:52" },
          { url: "https://www.youtube.com/watch?v=5poR11mE9P4", added: "2026-11-22T12:53" },
          { url: "https://www.youtube.com/watch?v=VfZA1sIKjtc", added: "2026-11-27T12:34" },
          { url: "https://www.youtube.com/watch?v=42n7nb2N6XI", added: "2026-11-27T12:35" },
          { url: "https://www.youtube.com/watch?v=uGA0Q4LcxXQ", added: "2026-11-27T12:36" },
          { url: "https://www.youtube.com/watch?v=rxmxH91RCa0", added: "2026-11-27T12:37" },
          { url: "https://www.youtube.com/watch?v=kKe1EsbvKg4", added: "2026-11-27T12:38" },
          { url: "https://www.youtube.com/watch?v=-uTVAQc_Exg", added: "2026-11-27T13:02" },
          { url: "https://www.youtube.com/watch?v=X35X4a2E1-M", added: "2026-11-27T13:03" },
        ],
      },
      {
        id: "worship",
        title: { ar: "العبادات", en: "Acts of worship" },
        items: [
          { url: "https://www.youtube.com/watch?v=S6zEVo_F_qw", added: "2026-11-27T12:15" },
          { url: "https://www.youtube.com/watch?v=ciokhXA37cs", added: "2026-11-27T12:28" },
          { url: "https://www.youtube.com/watch?v=iEMLAUwVAk8", added: "2026-11-27T12:39" },
          { url: "https://www.youtube.com/watch?v=4SvFDkMyT7E", added: "2026-11-27T12:58" },
          { url: "https://www.youtube.com/watch?v=sLy8yMk2qcE", added: "2026-11-27T13:04" },
        ],
      },
      {
        id: "porn-recovery",
        title: { ar: "التعافي من الإباحية", en: "Recovering from pornography" },
        items: [
          { url: "https://www.youtube.com/watch?v=CSIry2i0nTI", added: "2026-11-27T12:04" },
          { url: "https://www.youtube.com/watch?v=_22rvDwhB_E", added: "2026-11-27T12:29" },
        ],
      },
      {
        id: "advice",
        title: { ar: "نصائح", en: "Advice" },
        items: [
          { url: "https://www.youtube.com/watch?v=g3vDlFAjiHQ", added: "2026-11-22T12:36" },
          { url: "https://www.youtube.com/watch?v=LT9wsFT-Vig", added: "2026-11-22T12:40" },
          { url: "https://www.youtube.com/watch?v=P0ujBzB1lco", added: "2026-11-22T12:41" },
          { url: "https://www.youtube.com/watch?v=f3_40WBfPts", added: "2026-11-22T12:47" },
          { url: "https://www.youtube.com/watch?v=nklMziZ-GHQ", added: "2026-11-22T12:54" },
          { url: "https://www.youtube.com/watch?v=Cw4P1msl6YE", added: "2026-11-27T12:31" },
          { url: "https://www.youtube.com/watch?v=vby0466g5dw", added: "2026-11-27T12:48" },
        ],
      },
      {
        id: "people-skills",
        title: { ar: "فن التعامل مع الناس", en: "Dealing with people" },
        items: [
          { url: "https://www.youtube.com/watch?v=LlDQNh2ZLTo", added: "2026-11-27T12:55" },
          { url: "https://www.youtube.com/watch?v=Q5qyGcYszsc", added: "2026-11-27T12:56" },
          { url: "https://www.youtube.com/watch?v=A8dfGGLzh2U", added: "2026-11-27T12:57" },
          { url: "https://www.youtube.com/watch?v=gtcDUMg4hX8", added: "2026-11-27T12:59" },
        ],
      },
      {
        id: "islamic-studies",
        title: { ar: "طلب العلم الشرعي", en: "Studying Islamic knowledge" },
        items: [
          { url: "https://www.youtube.com/watch?v=K9m35qrKtTE", added: "2026-11-06T18:26" },
          { url: "https://www.youtube.com/watch?v=lzbYDer_weU", added: "2026-11-22T12:50" },
        ],
      },
      {
        id: "fiqh",
        title: { ar: "مسائل فقهية", en: "Questions of Islamic law" },
        items: [
          { url: "https://www.youtube.com/watch?v=YEF4wgXGy4I", added: "2026-11-27T12:08" },
          { url: "https://www.youtube.com/watch?v=y3_UGuzM5Ks", added: "2026-11-27T12:09" },
          { url: "https://www.youtube.com/watch?v=cyI7-Qwwhd8", added: "2026-11-27T12:18" },
        ],
      },
      {
        id: "family",
        title: { ar: "الأسرة والمجتمع", en: "Family and society" },
        items: [
          { url: "https://www.youtube.com/watch?v=pm1PRg-_q5g", added: "2026-11-06T18:20" },
          { url: "https://www.youtube.com/watch?v=SoNssPRyQTE", added: "2026-11-06T18:23" },
          { url: "https://www.youtube.com/watch?v=ylJ-Sm3UZWg", added: "2026-11-27T12:17" },
          { url: "https://www.youtube.com/watch?v=lHJeLnUdbx8", added: "2026-11-27T12:44" },
          { url: "https://www.youtube.com/watch?v=HBzY1gZRArQ", added: "2026-11-27T12:51" },
          { url: "https://www.youtube.com/watch?v=yOCeXodgJHA", added: "2026-11-27T12:53" },
        ],
      },
      {
        id: "doubts",
        title: { ar: "الإلحاد والرد على الشبهات", en: "Atheism and answering doubts" },
        items: [
          { url: "https://www.youtube.com/watch?v=LquO5LWcf6Y", added: "2026-11-06T18:22" },
          { url: "https://www.youtube.com/watch?v=3WVIycBGRRE", added: "2026-11-06T18:24" },
          { url: "https://www.youtube.com/watch?v=eaW10GIWIpQ", added: "2026-11-09T13:32" },
          { url: "https://www.youtube.com/watch?v=xC5eGRht7Ig", added: "2026-11-21T06:02" },
          { url: "https://www.youtube.com/watch?v=GEOibv1sDas", added: "2026-11-21T06:06" },
          { url: "https://www.youtube.com/watch?v=qjwLpnEv2pM", added: "2026-11-22T12:38" },
          { url: "https://www.youtube.com/watch?v=3U-0pPfyU8A", added: "2026-11-22T12:49" },
          { url: "https://www.youtube.com/watch?v=pZlktc3hrZk", added: "2026-11-27T12:00" },
          { url: "https://www.youtube.com/watch?v=InHfj8WEJrQ", added: "2026-11-27T12:01" },
          { url: "https://www.youtube.com/watch?v=SGGs8t5JzrU", added: "2026-11-27T12:16" },
          { url: "https://www.youtube.com/watch?v=MuAdIBJGZeU", added: "2026-11-27T12:20" },
          { url: "https://www.youtube.com/watch?v=pljzvP5o2Lg", added: "2026-11-27T12:21" },
          { url: "https://www.youtube.com/watch?v=beylpiOW0SQ", added: "2026-11-27T12:22" },
          { url: "https://www.youtube.com/watch?v=0mzJptzg4Tw", added: "2026-11-27T12:24" },
          { url: "https://www.youtube.com/watch?v=mJicnGqY7e0", added: "2026-11-27T12:25" },
          { url: "https://www.youtube.com/watch?v=9kLXOdAn3lQ", added: "2026-11-27T12:54" },
          { url: "https://www.youtube.com/watch?v=QIPzwDxDdJg", added: "2026-11-28T12:00" },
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
        id: "religions",
        title: { ar: "مقارنة الأديان", en: "Comparative religion" },
        items: [
          { url: "https://www.youtube.com/watch?v=YBEHhaTO2YY", added: "2026-11-27T12:19" },
          { url: "https://www.youtube.com/watch?v=KXUZfXl-UrY", added: "2026-11-27T13:10" },
          { url: "https://www.youtube.com/watch?v=38wMRPu3XgI", added: "2026-11-27T13:11" },
          { url: "https://www.youtube.com/watch?v=wbBGfCFOXmY", added: "2026-11-27T13:12" },
          { url: "https://www.youtube.com/watch?v=zpJqmwjVlYQ", added: "2026-11-27T13:13" },
          { url: "https://www.youtube.com/watch?v=uKPcU75PIow", added: "2026-11-27T13:14" },
          { url: "https://www.youtube.com/watch?v=P6iFPz-JhRs", added: "2026-11-27T13:21" },
          { url: "https://www.youtube.com/watch?v=hNVx7kWkmaM", added: "2026-11-27T13:24" },
          { url: "https://www.youtube.com/watch?v=GKXWjpVAcnY", added: "2026-11-28T12:00" },
        ],
      },
      {
        id: "shia",
        title: { ar: "الرد على الشيعة", en: "Answering Shia claims" },
        items: [
          { url: "https://www.youtube.com/watch?v=3P9vU3GxTp8", added: "2026-11-27T12:13" },
          { url: "https://www.youtube.com/watch?v=KVgSeDpJEYo", added: "2026-11-27T12:14" },
          { url: "https://www.youtube.com/watch?v=85VN8XypuY0", added: "2026-11-27T12:23" },
          { url: "https://www.youtube.com/watch?v=j6TvtCYAj18", added: "2026-11-27T13:05" },
          { url: "https://www.youtube.com/watch?v=31aX7UBX3SQ", added: "2026-11-27T13:07" },
          { url: "https://www.youtube.com/watch?v=CAOg9vnR4XA", added: "2026-11-27T13:08" },
          { url: "https://www.youtube.com/watch?v=9PsOLcusYJU", added: "2026-11-27T13:09" },
        ],
      },
      {
        id: "dawah",
        title: { ar: "دعوة غير المسلمين", en: "Inviting non-Muslims to Islam" },
        items: [
          { url: "https://www.youtube.com/watch?v=byfPLUZ1XQE", added: "2026-11-27T12:03" },
          { url: "https://www.youtube.com/watch?v=labpu-tWMqM", added: "2026-11-27T13:15" },
          { url: "https://www.youtube.com/watch?v=uYm0xzEmif8", added: "2026-11-27T13:16" },
          { url: "https://www.youtube.com/watch?v=6jT70xcqd94", added: "2026-11-27T13:17" },
          { url: "https://www.youtube.com/watch?v=Y4qYYlxvIZA", added: "2026-11-27T13:18" },
          { url: "https://www.youtube.com/watch?v=DdAcPNMGG4s", added: "2026-11-27T13:19" },
        ],
      },
      {
        // د. عبدالله رشدي: his five latest videos, oldest first; then two from محمد غنايم Plus and one from فداءالدين; then
        // (2026-11-27) newer ones from عبدالله رشدي، محمد الخزرجي، محمد غنايم Plus and YUOSEF JO.
        id: "sunnah-deniers",
        title: { ar: "منكرو السنة", en: "Sunnah deniers" },
        items: [
          { url: "https://www.youtube.com/watch?v=sbsbKujWa4Y", added: "2026-11-13T20:40" },
          { url: "https://www.youtube.com/watch?v=nQP33ZnKlFw", added: "2026-11-13T20:41" },
          { url: "https://www.youtube.com/watch?v=3jJWw33fao4", added: "2026-11-13T20:42" },
          { url: "https://www.youtube.com/watch?v=D4i4LjjWuEw", added: "2026-11-13T20:43" },
          { url: "https://www.youtube.com/watch?v=GJiDxsa0GcU", added: "2026-11-13T20:44" },
          { url: "https://www.youtube.com/watch?v=zgyBg8qj05I", added: "2026-11-21T06:05" },
          { url: "https://www.youtube.com/watch?v=U8q98OQYsBE", added: "2026-11-21T06:07" },
          { url: "https://www.youtube.com/watch?v=CgOCaxgq4xA", added: "2026-11-22T12:46" },
          { url: "https://www.youtube.com/watch?v=Pl6I0M7dSPo", added: "2026-11-27T12:05" },
          { url: "https://www.youtube.com/watch?v=SrFpAuCC5a0", added: "2026-11-27T12:06" },
          { url: "https://www.youtube.com/watch?v=HtzTODLfOIU", added: "2026-11-27T12:07" },
          { url: "https://www.youtube.com/watch?v=YPaoIjidC2M", added: "2026-11-27T12:10" },
          { url: "https://www.youtube.com/watch?v=2tgCNBAJRrw", added: "2026-11-27T12:11" },
          { url: "https://www.youtube.com/watch?v=Fq2ft_FcvlI", added: "2026-11-27T12:12" },
          { url: "https://www.youtube.com/watch?v=bdj2Ver_gQ4", added: "2026-11-27T12:46" },
          { url: "https://www.youtube.com/watch?v=V6-VI7wEe1M", added: "2026-11-27T12:52" },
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
          { url: "https://www.youtube.com/watch?v=knPpPBr14Ec", added: "2026-11-21T06:01" },
          { url: "https://www.youtube.com/watch?v=Zlqi3scAQ98", added: "2026-11-27T12:50" },
        ],
      },
      {
        id: "energy-astrology",
        title: { ar: "دعاوى الطاقة والتنجيم", en: "Energy-healing claims and astrology" },
        items: [
          { url: "https://www.youtube.com/watch?v=JMsxXg41I2o", added: "2026-11-10T12:25" },
          { url: "https://www.youtube.com/watch?v=_fdlTA0vwA0", added: "2026-11-21T06:00" },
          { url: "https://www.youtube.com/watch?v=sybpQo7K5eU", added: "2026-11-21T06:04" },
        ],
      },
      {
        id: "sorcery",
        title: { ar: "السحر والشعوذة", en: "Sorcery and charlatans" },
        items: [
          { url: "https://www.youtube.com/watch?v=4IIaoKdsTf8", added: "2026-11-27T12:02" },
          { url: "https://www.youtube.com/watch?v=xoURCUZl84Y", added: "2026-11-27T13:06" },
        ],
      },
      {
        id: "colonialism",
        title: { ar: "جرائم الاستعمار", en: "Crimes of colonialism" },
        items: [
          { url: "https://www.youtube.com/watch?v=bQPG_1mJqtk", added: "2026-11-22T12:51" },
        ],
      },
      {
        id: "ummah",
        title: { ar: "قضايا الأمة", en: "Issues of the Muslim ummah" },
        items: [
          { url: "https://www.youtube.com/watch?v=7C4t3CxdhZU", added: "2026-11-22T12:45" },
          { url: "https://www.youtube.com/watch?v=IJLiQ__g5UE", added: "2026-11-22T12:48" },
          { url: "https://www.youtube.com/watch?v=iQHK0q8snSw", added: "2026-11-22T12:57" },
          { url: "https://www.youtube.com/watch?v=2UkbCb8oNgA", added: "2026-11-27T12:27" },
          { url: "https://www.youtube.com/watch?v=GfWnB-EP0hc", added: "2026-11-27T12:30" },
          { url: "https://www.youtube.com/watch?v=p2OhDQLDD0Y", added: "2026-11-27T12:32" },
          { url: "https://www.youtube.com/watch?v=eiGKja3rEnk", added: "2026-11-27T12:42" },
          { url: "https://www.youtube.com/watch?v=Lzjn_xtYKfk", added: "2026-11-27T13:20" },
        ],
      },
      {
        id: "podcasts",
        title: { ar: "بودكاست", en: "Podcasts" },
        items: [
          { url: "https://www.youtube.com/watch?v=pIVlYDFQc6o", added: "2026-11-08T12:15" },
          { url: "https://www.youtube.com/watch?v=TGUsvlJIXXw", added: "2026-11-09T13:40" },
          { url: "https://www.youtube.com/watch?v=jvmSmOdsIEs", added: "2026-11-13T20:45" },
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
    title: { ar: "محتوى ترفيهي تقني", en: "Tech entertainment" },
    videos: [
      {
        id: "ai-jobs",
        title: { ar: "الذكاء الاصطناعي وسوق العمل", en: "AI and the job market" },
        items: [
          { url: "https://www.youtube.com/watch?v=qNZJSUg6eBs", added: "2026-11-06T18:19" },
          { url: "https://www.youtube.com/watch?v=6nSjJB1P9g0", added: "2026-11-09T13:40" },
          { url: "https://www.youtube.com/watch?v=H83kXw65p-Y", added: "2026-11-09T13:40" },
          { url: "https://www.youtube.com/watch?v=gICXsDDyOOA", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=xExeu_4pF3I", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=dVU5ju1wvcQ", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=DOxAZ4h2TSM", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=c-IEmWbUbKc", added: "2026-11-19T13:29" },
        ],
      },
      // Videos about Claude and other AI tools from the recommended tech channels, by what they teach (Shorts left out);
      // two in «أخبار ومقارنات» come from Islamic channels we recommend (د. إياد قنيبي، محمد غنايم Plus).
      {
        id: "ai-basics",
        title: { ar: "تعلّم أدوات الذكاء الاصطناعي من الصفر", en: "Learning AI tools from scratch" },
        items: [
          { url: "https://www.youtube.com/watch?v=oz44Wp22iCU", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=ss8pLZ1BLoM", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=azy3_sBMYCM", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=zfgxi_ZS5mo", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=jWh-ZIBBcZ4", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=-idQ6fDYiH8", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=kELkBDg_uyo", added: "2026-11-19T13:23" },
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
          { url: "https://www.youtube.com/watch?v=D6xnyhTwoNI", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=9HDwZ2UZnD0", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=RiLZbpbr5z4", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=SOn6B2qRRpI", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=Qz2emyv6KgQ", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=6XehQFLbcic", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=IMgvCYcS0MA", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=7XARMor6LvY", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=wMb5mYvksiM", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=rLHYmVqWFEQ", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=5203cHt15A8", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=NKeMZOnat8s", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=blt4ldLC5Mo", added: "2026-11-19T13:27" },
        ],
      },
      {
        id: "ai-design",
        title: { ar: "التصميم بالذكاء الاصطناعي", en: "Design with AI" },
        items: [
          { url: "https://www.youtube.com/watch?v=bvDVXBIO6EI", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=KKc_rdk28_4", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=xmUuAUVyj24", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=DAVi1aoM1Ww", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=fcYY4naHzcI", added: "2026-11-19T13:25" },
        ],
      },
      {
        id: "ai-video",
        title: { ar: "المونتاج بأدوات الذكاء الاصطناعي", en: "Video editing with AI tools" },
        items: [
          { url: "https://www.youtube.com/watch?v=VmJvywPQvqE", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=Ph04YzvlySg", added: "2026-11-09T13:34" },
          { url: "https://www.youtube.com/watch?v=RmKMS8Jufzc", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=Hxaq_laJU8s", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=KOUJEIvcVH4", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=MooxWCORyc4", added: "2026-11-19T13:22" },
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
          { url: "https://www.youtube.com/watch?v=ImWv0eImQYQ", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=fPnkKuQUYTM", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=z-2IVs3PrvU", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=1OTBidv5mMw", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=9yXxCtz4O9Y", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=1wqVIgy9w4A", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=T3DwmwV4iso", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=9H-jXtWBq5U", added: "2026-11-19T13:25" },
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
          { url: "https://www.youtube.com/watch?v=peDwqfd0cAA", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=5vkDSfqGhwQ", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=V3C3ilcMgPc", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=usMQj9Iu4jU", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=nua2w0Uc4SI", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=SukVSRLrkVs", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=MCgN6rP0S9g", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=Zzu95B2q510", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=2x-2Ki71h-4", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=BNv1kxC84ZA", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=6LFA_BHEYU8", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=VFrS685dVYQ", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=IgfciB655kM", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=NR6QqS6T7ro", added: "2026-11-27T12:26" },
          { url: "https://www.youtube.com/watch?v=CYwqDGPoTVU", added: "2026-11-27T12:45" },
        ],
      },
      {
        id: "ai-agents",
        title: { ar: "وكلاء الذكاء الاصطناعي", en: "AI agents" },
        items: [
          { url: "https://www.youtube.com/watch?v=RcwMwtnkQbc", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=gofvNZciI7U", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=-Q-Lqcud2v8", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=x9WINZp8Ct4", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=-t5AXDt8yBk", added: "2026-11-19T13:29" },
        ],
      },
      {
        id: "learn-programming",
        title: { ar: "تعلّم البرمجة: الطريق والنصائح", en: "Learning to code: the path and advice" },
        items: [
          { url: "https://www.youtube.com/watch?v=rULLqZhsn5w", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=SLLO81BUfF4", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=-cRABLd2Ckk", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=gHG3mQeKCfA", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=AfeW910jn78", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=LSVgzC2RJ3A", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=-wmRY8VEsRg", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=t4hjOS05Muc", added: "2026-11-19T13:26" },
        ],
      },
      {
        id: "career",
        title: { ar: "الوظائف والعمل الحر", en: "Jobs and freelancing" },
        items: [
          { url: "https://www.youtube.com/watch?v=2a48Uu0kH8E", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=ER_CzhR6JVQ", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=9fuLFb1SmBA", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=qrewVOge8OM", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=994nbZv1P0c", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=EaqrQeJgN30", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=Rdn0WQcsF5g", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=EXSl6jAtNfg", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=soqfc47pHxI", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=nJ-Xf9GP1zY", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=0E0YW-oYDkM", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=MAigX0Z-Tog", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=HnM23jUSYFI", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=TGy8rcLI-zc", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=ZY0G94oMTmc", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=lXbHeFoGnrE", added: "2026-11-19T13:23" },
        ],
      },
      {
        id: "web-dev",
        title: { ar: "تطوير الويب", en: "Web development" },
        items: [
          { url: "https://www.youtube.com/watch?v=NI337ED9XMY", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=lq2iXziFg1k", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=QMINxTaV9IM", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=scQL1TjycR4", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=OS2zUThSNuQ", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=9UnBFyZ58fw", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=NMfJYMHKThY", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=MABIjYUndDw", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=Zks4DtbRSF4", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=0t4xGM1IMgo", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=5PbmjScmt4Y", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=hUQPu-RWJ_U", added: "2026-11-19T13:21" },
        ],
      },
      {
        id: "mobile-apps",
        title: { ar: "تطبيقات الموبايل", en: "Mobile apps" },
        items: [
          { url: "https://www.youtube.com/watch?v=v_WWhv61Ms8", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=g4BqS4E2sXI", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=Lc2jFb6QjHY", added: "2026-11-19T13:25" },
        ],
      },
      {
        id: "software-quality",
        title: { ar: "هندسة البرمجيات وجودة الكود", en: "Software engineering and code quality" },
        items: [
          { url: "https://www.youtube.com/watch?v=oNElDx0KsYg", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=c0c1NmAfLuM", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=yK8LC_JbH00", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=u327eeZLfLs", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=CnzCXtvDLzA", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=OT2SbUIR4ps", added: "2026-11-19T13:22" },
        ],
      },
      {
        id: "databases",
        title: { ar: "قواعد البيانات", en: "Databases" },
        items: [
          { url: "https://www.youtube.com/watch?v=8KTogNc06UU", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=wKQG3jvwEKw", added: "2026-11-19T13:28" },
        ],
      },
      {
        id: "hosting",
        title: { ar: "النشر والاستضافة والخوادم", en: "Deployment, hosting and servers" },
        items: [
          { url: "https://www.youtube.com/watch?v=DevQaHbgcB4", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=Xnu-zoqopNM", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=jSNMPZ3Ti8I", added: "2026-11-19T13:28" },
        ],
      },
      {
        id: "networks",
        title: { ar: "الشبكات والإنترنت", en: "Networks and the internet" },
        items: [
          { url: "https://www.youtube.com/watch?v=ySERGP52pdc", added: "2026-11-19T13:21" },
          { url: "https://www.youtube.com/watch?v=2YpGgK72T8U", added: "2026-11-19T13:25" },
        ],
      },
      {
        id: "cybersecurity",
        title: { ar: "الأمن السيبراني", en: "Cybersecurity" },
        items: [
          { url: "https://www.youtube.com/watch?v=MXHIGqQq6eQ", added: "2026-11-19T13:23" },
          { url: "https://www.youtube.com/watch?v=1O3L1hzfRQc", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=O3a7pUM7Vew", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=_J10zvn4ZAM", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=qzHhoS5jXMw", added: "2026-11-19T13:28" },
          { url: "https://www.youtube.com/watch?v=D_D6L-RE6FQ", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=yHWkYCjGjI8", added: "2026-11-19T13:26" },
          { url: "https://www.youtube.com/watch?v=oRujWyZiCUw", added: "2026-11-19T13:25" },
          { url: "https://www.youtube.com/watch?v=XGBsJqO_usA", added: "2026-11-19T13:24" },
          { url: "https://www.youtube.com/watch?v=8rI0DTvtpEs", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=AqkTrwrBlGc", added: "2026-11-19T13:21" },
        ],
      },
      {
        id: "automation",
        title: { ar: "الأتمتة", en: "Automation" },
        items: [
          { url: "https://www.youtube.com/watch?v=GUZYa8K-_ec", added: "2026-11-19T13:30" },
          { url: "https://www.youtube.com/watch?v=ZJKbFj3OKeI", added: "2026-11-19T13:29" },
          { url: "https://www.youtube.com/watch?v=h57lGKNev9s", added: "2026-11-19T13:27" },
          { url: "https://www.youtube.com/watch?v=qowb41lzpgc", added: "2026-11-19T13:26" },
        ],
      },
      {
        id: "seo-marketing",
        title: { ar: "السيو والتسويق الرقمي", en: "SEO and digital marketing" },
        items: [
          { url: "https://www.youtube.com/watch?v=gl4pV-YBTSo", added: "2026-11-19T13:22" },
          { url: "https://www.youtube.com/watch?v=2ZKw0jdYFr8", added: "2026-11-19T13:24" },
        ],
      },
      {
        id: "startups",
        title: { ar: "ريادة الأعمال والمنتجات", en: "Startups and products" },
        items: [
          { url: "https://www.youtube.com/watch?v=1si8vGPu4CM", added: "2026-11-19T13:24" },
        ],
      },
      {
        id: "electronics-repair",
        title: { ar: "صيانة الإلكترونيات", en: "Electronics repair" },
        items: [
          { url: "https://www.youtube.com/watch?v=JMbuYOn34xI", added: "2026-11-16T15:50" },
          { url: "https://www.youtube.com/watch?v=by1ITGPVojU", added: "2026-11-20T03:41" },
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
