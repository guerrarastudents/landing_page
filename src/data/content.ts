export const site = {
  name: "مؤسسة الطلبة الجامعيين القراريين",
  shortName: "الطلبة الجامعيون القراريون",
  url: "https://talaba.org",
  appUrl: "https://app.talaba.org",
  description:
    "مؤسسة طلابية جامعية تمكّن الطالب عبر الوعي والانتماء والتميز والإبداع والعطاء.",
  socials: [
    { label: "فيسبوك", platform: "facebook", href: "https://facebook.com/guerrarastudents" },
    { label: "إنستغرام", platform: "instagram", href: "https://instagram.com/guerrara_students" },
    { label: "تيليجرام", platform: "telegram", href: "https://t.me/guerrarstudents" },
  ] as const,
};

export const nav = [
  { label: "الرئيسية", href: "/" },
  { label: "من نحن", href: "/#about" },
  { label: "رؤيتنا", href: "/#vision" },
  { label: "أرقامنا", href: "/#numbers" },
  { label: "شركاؤنا", href: "/#partners" },
  { label: "المقالات", href: "/articles", soon: true },
];

export type StatTone = "progress" | "start" | "done" | "near";

export interface Stat {
  value: string;
  label: string;
  status: string;
  tone: StatTone;
  percent: number;
}

export const season = "أهداف موسم 2026/2027";

export const stats: Stat[] = [
  { value: "451", label: "طلبة منخرطون", status: "قيد التقدم", tone: "progress", percent: 60 },
  { value: "42", label: "طلبة فاعلون", status: "بداية الطريق", tone: "start", percent: 25 },
  { value: "22", label: "طلبة قياديون", status: "تم تجاوز الهدف", tone: "done", percent: 100 },
  { value: "22", label: "شراكات فعالة", status: "تم تجاوز الهدف", tone: "done", percent: 100 },
  { value: "9", label: "برامج مستقرة", status: "يقترب من التحقق", tone: "near", percent: 80 },
];

export const about = {
  heading: "من نحن",
  intro:
    "نحن امتداد لتاريخ طلبة القرارة وأجيالهم المتعاقبة، وثمرة تراكم خبراتهم وتجاربهم في العمل الطلابي عبر السنين. مؤسستنا ابنة هذا المجتمع ومن رحمه، وتدين بالولاء المطلق لهيئاته العرفية.",
  body:
    "ونعمل على تكوين الطالب معرفيًا ومهاريًا وقيميًا، ليكون فاعلًا في مجتمعه وقادرًا على قيادة المبادرات.",
  values: ["الوعي", "الانتماء", "التميز", "الإبداع", "العطاء"],
  governance: {
    title: "كيف نُسَيَّر؟",
    intro:
      "مجلس تنفيذي منتخب يقود العمل اليومي، وجمعية عامة تجتمع دوريًا لصناعة القرار.",
    items: [
      {
        title: "لقاء المعايدة السنوي",
        body: "مساحة للتواصل وتبادل الخبرات بين الأعضاء والقيادات.",
      },
      {
        title: "فرق البرامج",
        body: "لكل برنامج مسؤول وفريق يتولى التخطيط والتنفيذ والتقييم.",
      },
    ],
  },
};

export const vision = {
  heading: "رؤيتنا",
  year: "2030",
  intro:
    "أن تصبح مؤسسة الطلبة القراريين نموذجًا محليًا في تمكين طلبة القرارة من التأثير الإيجابي في المجتمع، عبر شبكة تضم أكثر من 1000 طالب فاعل، وما لا يقل عن 40 مبادرة مستدامة.",
  cardLabel: "أهداف 2030",
  metrics: [
    { value: "1000", label: "طالب فاعل", gold: false },
    { value: "40", label: "مبادرة مستدامة", gold: true },
  ],
  pillars: [
    { title: "تمكين", body: "صقل المهارات وبناء القدرات" },
    { title: "شبكة", body: "شبكة طلبة وشراكات فاعلة" },
    { title: "أثر", body: "تأثير إيجابي في المجتمع" },
  ],
};

export interface PartnerItem {
  slug?: string;
  name: string;
  text?: string;
}

export interface PartnerTier {
  key: string;
  label: string;
  items: PartnerItem[];
}

export const partners = {
  heading: "شركاؤنا",
  intro:
    "نتعاون مع شركات ومؤسسات تثق بطلبتنا وتؤمن بقدراتهم، لنصنع معًا أثرًا يمتد خارج أسوار الجامعة.",
  tiers: [
    {
      key: "official",
      label: "الرعاة الرسميون",
      items: [
        { slug: "cph", name: "CPH" },
        { slug: "cad", name: "CAD" },
        { slug: "saidi", name: "SAIDI" },
        { slug: "rowad", name: "الرواد" },
        { slug: "proflane", name: "PROFLANE" },
        { slug: "leader", name: "LEADER ALUMINIUM" },
        { slug: "tiscoba", name: "TISCOBA" },
        { slug: "ima", name: "IMA" },
        { slug: "a3yan", name: "أعيان قرارة" },
        { slug: "caame", name: "CAAME" },
        { slug: "elwissam", name: "الوسام" },
        { name: "عشيرة آت كاسي بن الناصر", text: "عشيرة آت كاسي بن الناصر" },
      ],
    },
    {
      key: "gold",
      label: "الرعاة الذهبيون",
      items: [
        { slug: "ntb", name: "NTB" },
        { slug: "assly", name: "ASSLY" },
        { slug: "san", name: "SAN WATER" },
        { slug: "borsan", name: "BORSAN" },
        { slug: "inourar", name: "INOURAR" },
        { slug: "uveds", name: "UVEDS" },
      ],
    },
    {
      key: "silver",
      label: "الرعاة الفضيون",
      items: [
        { slug: "yapap", name: "YAPAP" },
        { slug: "gsp", name: "GSP" },
      ],
    },
  ] as PartnerTier[],
};

export const join = {
  title: "انضم للمؤسسة وابدأ رحلتك الآن",
  lead: "كن جزءًا من مجتمع طلابي واعٍ منتمٍّ، واصنع أثرًا يمتد خارج الجامعة.",
  cta: "سجّل الآن عبر التطبيق",
};
