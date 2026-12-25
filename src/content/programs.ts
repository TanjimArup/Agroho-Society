import type { Locale } from "@/context/LanguageContext";

export type ProgramStage = "Programme" | "Pilot" | "Programme Design";

export interface ProgramItem {
  slug: string;
  stage: ProgramStage;
  stageBn: string;
  image: string;
  gallery?: string[];
  secondaryImage?: string;
  secondaryCaption?: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  targetCommunities: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  recognition?: Record<Locale, string>;
  tags: Record<Locale, string[]>;
}

export const PROGRAMS: ProgramItem[] = [
  {
    slug: "mobile-hospitals-community-health",
    stage: "Programme",
    stageBn: "কর্মসূচি",
    image: "/images/1.jpeg",
    gallery: ["/images/1.jpeg", "/images/2.jpeg"],
    title: {
      en: "Mobile Hospitals & Community Health",
      bn: "ভ্রাম্যমাণ হাসপাতাল ও কমিউনিটি স্বাস্থ্যসেবা",
    },
    summary: {
      en: "Mobile healthcare services for garment (RMG) workers and underserved communities across Dhaka, Gazipur, and Narayanganj, combining door-to-door outreach with primary medical care.",
      bn: "ঢাকা, গাজীপুর ও নারায়ণগঞ্জের তৈরি পোশাক (RMG) শ্রমিক এবং সুবিধাবঞ্চিত জনগোষ্ঠীর জন্য ভ্রাম্যমাণ স্বাস্থ্যসেবা, বাড়ি বাড়ি গিয়ে প্রাথমিক চিকিৎসা ও স্বাস্থ্য সচেতনতা কার্যক্রম।",
    },
    targetCommunities: {
      en: "Garment (RMG) workers and underserved urban and peri-urban communities across Dhaka, Gazipur, Narayanganj, and surrounding industrial clusters.",
      bn: "ঢাকা, গাজীপুর, নারায়ণগঞ্জ এবং আশেপাশের শিল্পাঞ্চলের তৈরি পোশাক (RMG) শ্রমিক ও সুবিধাবঞ্চিত নগর ও প্রান্তিক জনগোষ্ঠী।",
    },
    deliverables: {
      en: [
        "Mobile clinic deployments directly at factory gates and worker neighbourhoods",
        "Door-to-door health visits and maternal & family health screening",
        "Primary medical consultations and essential preventative health awareness",
        "Structured referral linkages to secondary and specialist healthcare facilities",
      ],
      bn: [
        "কারখানা সংলগ্ন এলাকা ও শ্রমিক বসতিতে সরাসরি ভ্রাম্যমাণ ক্লিনিক পরিচালনা",
        "বাড়ি বাড়ি গিয়ে স্বাস্থ্য পরিদর্শন ও প্রাথমিক স্বাস্থ্য পরীক্ষা",
        "প্রাথমিক চিকিৎসা পরামর্শ এবং প্রতিরোধমূলক স্বাস্থ্য সচেতনতা কার্যক্রম",
        "প্রয়োজনীয় ক্ষেত্রে উচ্চতর চিকিৎসা কেন্দ্রে রেফারেল সহায়তা",
      ],
    },
    recognition: {
      en: "Recognized with Silver and Bronze Awards from the Bangladesh Brand Forum for the Mobile Hospital Program.",
      bn: "ভ্রাম্যমাণ হাসপাতাল কর্মসূচির জন্য বাংলাদেশ ব্র্যান্ড ফোরাম থেকে সিলভার ও ব্রোঞ্জ পুরস্কারপ্রাপ্ত।",
    },
    tags: {
      en: ["Community health", "RMG clusters"],
      bn: ["কমিউনিটি স্বাস্থ্য", "পোশাক শিল্পাঞ্চল"],
    },
  },
  {
    slug: "wash-water-sanitation-hygiene",
    stage: "Programme",
    stageBn: "কর্মসূচি",
    image: "/images/3.JPG",
    gallery: ["/images/3.JPG", "/images/4.jpeg", "/images/5.JPG"],
    secondaryImage: "/images/IMG_0073.JPG",
    secondaryCaption: {
      en: "Industrial effluent outfall monitoring — citizen-led evidence connecting factory discharge to community water safety.",
      bn: "শিল্পবর্জ্য নির্গমন পর্যবেক্ষণ — কমিউনিটি ও নিরাপদ পানির সুরক্ষায় নাগরিক-নেতৃত্বাধীন তথ্য সংগ্রহ।",
    },
    title: {
      en: "Safe Water Supply",
      bn: "নিরাপদ পানি সরবরাহ",
    },
    summary: {
      en: "Safe drinking water, sanitation, and Menstrual Hygiene Management (MHM) interventions alongside Citizen Scientist water monitoring for communities affected by industrial pollution and scarcity.",
      bn: "শিল্পদূষণ ও পানি সংকটে আক্রান্ত জনগোষ্ঠী ও টেক্সটাইল শ্রমিকদের জন্য নিরাপদ পানি, স্যানিটেশন, ঋতুকালীন স্বাস্থ্যবিধি এবং নাগরিক বিজ্ঞানী ভিত্তিক পানি পর্যবেক্ষণ কার্যক্রম।",
    },
    targetCommunities: {
      en: "Textile and RMG workers, local schools, and communities across Dhaka, Gazipur, Narayanganj, Cumilla, Habiganj, Jhenaidah, Bogura, Chattogram, and Gaibandha affected by industrial effluent pollution, poor water quality, and scarcity.",
      bn: "ঢাকা, গাজীপুর, নারায়ণগঞ্জ, কুমিল্লা, হবিগঞ্জ, ঝিনাইদহ, বগুড়া, চট্টগ্রাম ও গাইবান্ধা অঞ্চলের শিল্পদূষণ ও পানি সংকটে ক্ষতিগ্রস্ত টেক্সটাইল ও তৈরি পোশাক শ্রমিক, বিদ্যালয় এবং স্থানীয় জনগোষ্ঠী।",
    },
    deliverables: {
      en: [
        "Piped water supply systems reaching 50,000+ people, including filtration facilities",
        "Community-based Reverse Osmosis (RO) water treatment plants serving 10,000+ people",
        "Rainwater harvesting systems providing safe water access to 1,000+ community members",
        "Citizen Scientist water testing, hygiene education (BCC/IEC), and Menstrual Hygiene Management (MHM) for 20,000+ RMG and textile workers",
      ],
      bn: [
        "ফিল্ট্রেশন সুবিধাসহ কমিউনিটিভিত্তিক পাইপড ওয়াটার সাপ্লাই সিস্টেম (৫০,০০০+ উপকারভোগী)",
        "কমিউনিটিভিত্তিক রিভার্স অসমোসিস (RO) ওয়াটার ট্রিটমেন্ট প্ল্যান্ট (১০,০০০+ উপকারভোগী)",
        "বৃষ্টির পানি সংরক্ষণ (Rainwater Harvesting) ব্যবস্থা (১,০০০+ উপকারভোগী)",
        "নাগরিক বিজ্ঞানী ভিত্তিক পানি পরীক্ষা এবং ২০,০০০+ পোশাক ও টেক্সটাইল শ্রমিকের জন্য MHM ও স্বাস্থ্যবিধি কার্যক্রম",
      ],
    },
    recognition: {
      en: "Implemented in partnership with organizations including Drip by Drip, Unilever, ACI Bangladesh, and Stanley Stella.",
      bn: "ড্রিপ বাই ড্রিপ, ইউনিলিভার, এসিআই বাংলাদেশ ও স্ট্যানলি স্টেলা-সহ বিভিন্ন অংশীদারের সহযোগিতায় বাস্তবায়িত।",
    },
    tags: {
      en: ["Clean water", "MHM & Citizen Science"],
      bn: ["নিরাপদ পানি", "স্বাস্থ্যবিধি ও নাগরিক বিজ্ঞান"],
    },
  },
  {
    slug: "soft-microfinance",
    stage: "Pilot",
    stageBn: "পাইলট",
    image: "/images/IMG_6151.JPG",
    gallery: ["/images/IMG_6151.JPG", "/images/6.JPG", "/images/7.JPG"],
    secondaryImage: "/images/IMG_6274.JPG",
    secondaryCaption: {
      en: "Seasonal agricultural and rural livelihood cycles supported through flexible, non-predatory repayment terms.",
      bn: "মৌসুমি কৃষি ও গ্রামীণ জীবিকার আয়ের চক্রের সাথে সামঞ্জস্যপূর্ণ নমনীয় ও কল্যাণমুখী ঋণ পরিশোধ ব্যবস্থা।",
    },
    title: {
      en: "Inclusive Finance",
      bn: "অন্তর্ভুক্তিমূলক অর্থায়ন",
    },
    summary: {
      en: "An empathetic, welfare-centered financing model coined by ATM Ridwanul Haque—capped at single-digit variable service fees (up to 8%) with zero compound interest and social trust guarantees.",
      bn: "এ টি এম রিদওয়ানুল হক-এর প্রবর্তিত একটি মানবিক ও কল্যাণমুখী অর্থায়ন মডেল — সর্বোচ্চ ৮% এক-অঙ্কের সার্ভিস ফি, চক্রবৃদ্ধি সুদহীন এবং সামাজিক আস্থার ভিত্তিতে জামানতমুক্ত ঋণ।",
    },
    targetCommunities: {
      en: "Low-income borrowers and financially excluded households—including persons with disabilities, minority communities, single mothers, informal workers, and rural farmers (piloted in Rupganj, Narayanganj).",
      bn: "রূপগঞ্জ (নারায়ণগঞ্জ)-সহ বিভিন্ন এলাকায় পাইলটকৃত নিম্ন-আয়ের পরিবার, প্রতিবন্ধী ব্যক্তি, সংখ্যালঘু জনগোষ্ঠী, একক মা, অপ্রাতিষ্ঠানিক শ্রমিক এবং ক্ষুদ্র কৃষক।",
    },
    deliverables: {
      en: [
        "Single-digit variable service fees capped at up to 8% with zero compound interest",
        "Transparent terms with no hidden charges, compulsory paid insurance, or forced add-on fees",
        "Late fees capped at 1% per year on overdue balances alongside genuine hardship waivers",
        "Social trust guarantees replacing physical collateral, with seasonal or small weekly repayment schedules",
        "Bundled non-financial support covering healthcare access, children's education, productive assets, and vocational training",
      ],
      bn: [
        "চক্রবৃদ্ধি সুদ ছাড়াই সর্বোচ্চ ৮% পর্যন্ত এক-অঙ্কের পরিবর্তনশীল সার্ভিস ফি",
        "কোনো গোপন চার্জ, বাধ্যতামূলক বীমা ফি বা জোরপূর্বক অতিরিক্ত খরচবিহীন স্বচ্ছ শর্তাবলি",
        "বকেয়া পরিশোধে বিলম্ব ফি বছরে সর্বোচ্চ ১% নির্ধারণ এবং সংকটকালে মওকুফ সুবিধা",
        "ভৌত জামানতের পরিবর্তে সামাজিক আস্থার নিশ্চয়তা এবং আয়ের চক্র অনুযায়ী সাপ্তাহিক বা মৌসুমি কিস্তি",
        "ঋণের পাশাপাশি স্বাস্থ্যসেবা, শিশুদের শিক্ষা, উৎপাদনশীল সম্পদ ও কারিগরি প্রশিক্ষণ সহায়তা",
      ],
    },
    tags: {
      en: ["Inclusive finance", "Rupganj pilot"],
      bn: ["অন্তর্ভুক্তিমূলক অর্থায়ন", "রূপগঞ্জ পাইলট"],
    },
  },
  {
    slug: "women-led-enterprise-circularity",
    stage: "Programme Design",
    stageBn: "পরিকল্পনা পর্যায়",
    image: "/images/8.jpeg",
    gallery: ["/images/8.jpeg", "/images/9.JPG", "/images/10.jpeg"],
    title: {
      en: "Women-Led Enterprise & Circularity",
      bn: "নারী-নেতৃত্বাধীন উদ্যোগ ও সার্কুলারিটি",
    },
    summary: {
      en: "Connecting women's micro-enterprise incubation, local menstrual hygiene production, and community plastic-waste collection and recycling to build resilient, eco-circular livelihoods.",
      bn: "নারী ক্ষুদ্র-উদ্যোক্তা উন্নয়ন, স্থানীয় ঋতুকালীন স্বাস্থ্যবিধি পণ্য উৎপাদন এবং প্লাস্টিক বর্জ্য সংগ্রহ ও পুনর্ব্যবহারের মাধ্যমে টেকসই ও পরিবেশবান্ধব জীবিকা গড়ে তোলা।",
    },
    targetCommunities: {
      en: "Women entrepreneurs, female RMG workers, and urban/industrial communities facing plastic waste accumulation and limited livelihood options.",
      bn: "নারী উদ্যোক্তা, নারী পোশাক শ্রমিক এবং প্লাস্টিক বর্জ্য ব্যবস্থাপনা সংকটে থাকা নগর ও শিল্পাঞ্চলের জনগোষ্ঠী।",
    },
    deliverables: {
      en: [
        "Women's micro-enterprise incubation, business literacy, and market linkage support",
        "Local production and distribution models for affordable menstrual hygiene (MHM) products",
        "Community-based plastic-waste collection, sorting, and circular recycling value chains",
        "Integration of women's economic agency with environmental sustainability across industrial zones",
      ],
      bn: [
        "নারী ক্ষুদ্র-উদ্যোক্তাদের প্রশিক্ষণ, ব্যবসায়িক দক্ষতা উন্নয়ন এবং বাজার সংযোগ সহায়তা",
        "সাশ্রয়ী ঋতুকালীন স্বাস্থ্যবিধি (MHM) পণ্যের স্থানীয় উৎপাদন ও বিতরণ মডেল",
        "কমিউনিটিভিত্তিক প্লাস্টিক বর্জ্য সংগ্রহ, বাছাই এবং সার্কুলার রিসাইক্লিং ভ্যালু চেইন",
        "শিল্পাঞ্চলে নারীর অর্থনৈতিক ক্ষমতায়নের সাথে পরিবেশগত টেকসই উন্নয়নের সমন্বয়",
      ],
    },
    tags: {
      en: ["Economic opportunity", "Circularity"],
      bn: ["অর্থনৈতিক সুযোগ", "সার্কুলারিটি"],
    },
  },
];
