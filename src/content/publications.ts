import type { Locale } from "@/context/LanguageContext";

export type PublicationCategory = "news" | "blog" | "pdf";

export interface PublicationItem {
  id: string;
  category: PublicationCategory;
  featured?: boolean;
  image?: string;
  source: Record<Locale, string>;
  date: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  urlPlaceholder: string;
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "pub-1",
    category: "news",
    featured: true,
    image: "/images/IMG_6151.JPG",
    source: { en: "New Age", bn: "নিউ এজ" },
    date: { en: "Oct 20, 2026", bn: "২০ অক্টোবর ২০২৬" },
    title: {
      en: "Soft Microfinance to reduce borrowers' burden",
      bn: "ঋণগ্রহীতাদের বোঝা কমাতে সফট মাইক্রোফাইন্যান্স",
    },
    excerpt: {
      en: "Coverage on how Agroho Society's single-digit, welfare-focused lending framework aims to lower borrowing costs for low-income families.",
      bn: "নিম্ন-আয়ের পরিবারের ঋণের বোঝা কমাতে আগ্রহ সোসাইটির এক-অঙ্কের কল্যাণমুখী ক্ষুদ্রঋণ কাঠামো নিয়ে প্রতিবেদন।",
    },
    urlPlaceholder:
      "https://www.newagebd.net/post/business-miscellany/318686/soft-microfinance-to-reduce-borrowers-burden",
  },
  {
    id: "pub-2",
    category: "blog",
    featured: true,
    image: "/images/IMG_6306.JPG",
    source: { en: "Daily Sun", bn: "ডেইলি সান" },
    date: { en: "Jul 1, 2025", bn: "১ জুলাই ২০২৫" },
    title: {
      en: "Soft Microfinance: Partnering, Not Just Lending",
      bn: "সফট মাইক্রোফাইন্যান্স: শুধু ঋণ নয়, অংশীদারিত্ব",
    },
    excerpt: {
      en: "ATM Ridwanul Haque examines why pairing affordable credit with health, education, and skill-building creates lasting household resilience.",
      bn: "সাশ্রয়ী ঋণের পাশাপাশি স্বাস্থ্য, শিক্ষা ও দক্ষতা উন্নয়ন যুক্ত করলে কীভাবে পরিবারের টেকসই সক্ষমতা গড়ে ওঠে তার বিশ্লেষণ।",
    },
    urlPlaceholder: "https://www.daily-sun.com/printversion/details/811747",
  },
  {
    id: "pub-3",
    category: "pdf",
    featured: true,
    image: "/images/IMG_0073.JPG",
    source: { en: "IRC WASH", bn: "আইআরসি ওয়াশ" },
    date: { en: "2015", bn: "২০১৫" },
    title: {
      en: "Nothing left to waste: The prospects for faecal sludge-based organic fertiliser in Bangladesh",
      bn: "বর্জ্য থেকে সম্পদ: বাংলাদেশে জৈব সার উৎপাদনের সম্ভাবনা",
    },
    excerpt: {
      en: "Co-authored by Digbijoy Dey, ATM Ridwanul Haque, Babar Kabir, Elisabeth Kvarnström, Peter McIntyre, and Sharmin Farhat Ubaid.",
      bn: "দিগ্বিজয় দে, এ টি এম রিদওয়ানুল হক, বাবর কবির ও সহ-গবেষকদের যৌথ গবেষণা প্রতিবেদন (IRC WASH)।",
    },
    urlPlaceholder:
      "http://www.ircwash.org/sites/default/files/faecal%20sludge%20management%20paper%20brac%20irc%202015.pdf",
  },
  {
    id: "pub-4",
    category: "news",
    source: { en: "Daily Sun", bn: "ডেইলি সান" },
    date: { en: "Oct 16, 2026", bn: "১৬ অক্টোবর ২০২৬" },
    title: {
      en: "New microfinance model seeks to lower borrowing costs",
      bn: "ঋণের খরচ কমাতে নতুন ক্ষুদ্রঋণ মডেল",
    },
    excerpt: {
      en: "Feature on the welfare-financing approach replacing compound interest and rigid schedules with social trust and borrower protection.",
      bn: "চক্রবৃদ্ধি সুদ ও কঠোর কিস্তির পরিবর্তে সামাজিক আস্থা ও ঋণগ্রহীতা সুরক্ষানির্ভর কল্যাণমুখী অর্থায়ন নিয়ে প্রতিবেদন।",
    },
    urlPlaceholder: "https://www.daily-sun.com/business-print/903767",
  },
  {
    id: "pub-5",
    category: "blog",
    source: { en: "New Age", bn: "নিউ এজ" },
    date: { en: "Nov 3, 2025", bn: "৩ নভেম্বর ২০২৫" },
    title: {
      en: "Soft Microfinance: Not to profit from poverty",
      bn: "দারিদ্র্য থেকে মুনাফা নয়: সফট মাইক্রোফাইন্যান্স",
    },
    excerpt: {
      en: "Opinion essay advocating ethical, non-predatory microfinance principles that protect vulnerable borrowers from debt traps.",
      bn: "দুর্বল ঋণগ্রহীতাদের ঋণের ফাঁদ থেকে রক্ষা করতে নৈতিক ও অলাভজনক মনোভাবাপন্ন ক্ষুদ্রঋণের পক্ষে মতামত প্রবন্ধ।",
    },
    urlPlaceholder: "https://www.newagebd.net/post/opinion/280922/not-to-profit-from-poverty",
  },
  {
    id: "pub-6",
    category: "blog",
    source: { en: "New Age", bn: "নিউ এজ" },
    date: { en: "May 24, 2025", bn: "২৪ মে ২০২৫" },
    title: {
      en: "Soft Microfinance: Economic justice",
      bn: "সফট মাইক্রোফাইন্যান্স ও অর্থনৈতিক ন্যায্যতা",
    },
    excerpt: {
      en: "Exploring how capped service fees and transparent lending rules advance economic justice for excluded communities.",
      bn: "সীমিত সার্ভিস ফি এবং স্বচ্ছ ঋণনীতি কীভাবে সুবিধাবঞ্চিত জনগোষ্ঠীর অর্থনৈতিক ন্যায্যতা নিশ্চিত করে তার আলোচনা।",
    },
    urlPlaceholder: "https://www.newagebd.net/post/opinion/265642/economic-justice",
  },
  {
    id: "pub-7",
    category: "blog",
    source: { en: "New Age", bn: "নিউ এজ" },
    date: { en: "Feb 2, 2025", bn: "২ ফেব্রুয়ারি ২০২৫" },
    title: {
      en: "Soft microfinance: potential game-changer",
      bn: "সফট মাইক্রোফাইন্যান্স: সম্ভাবনাময় পরিবর্তন",
    },
    excerpt: {
      en: "Analysis of how single-digit welfare credit can transform grassroots resilience across Bangladesh.",
      bn: "এক-অঙ্কের কল্যাণমুখী ঋণ কীভাবে বাংলাদেশের তৃণমূল অর্থনীতিতে ইতিবাচক পরিবর্তন আনতে পারে তার বিশ্লেষণ।",
    },
    urlPlaceholder:
      "https://www.newagebd.net/post/opinion/258247/soft-microfinance-potential-game-changer",
  },
  {
    id: "pub-8",
    category: "blog",
    source: { en: "Kalbela", bn: "কালবেলা" },
    date: { en: "Feb 2, 2025", bn: "২ ফেব্রুয়ারি ২০২৫" },
    title: {
      en: "Role of Soft Microfinance (সফট মাইক্রোফাইন্যান্সের ভূমিকা)",
      bn: "সফট মাইক্রোফাইন্যান্সের ভূমিকা",
    },
    excerpt: {
      en: "Bangla opinion column examining the social impact of borrower-first microfinance reform.",
      bn: "ঋণগ্রহীতা-কেন্দ্রিক ক্ষুদ্রঋণ সংস্কারের সামাজিক প্রভাব নিয়ে দৈনিক কালবেলায় প্রকাশিত বাংলা নিবন্ধ।",
    },
    urlPlaceholder: "https://www.kalbela.com/ajkerpatrika/joto-mot-toto-path/160570",
  },
  {
    id: "pub-9",
    category: "blog",
    source: { en: "The Daily Ittefaq", bn: "দৈনিক ইত্তেফাক" },
    date: { en: "Jan 13, 2025", bn: "১৩ জানুয়ারি ২০২৫" },
    title: {
      en: "Soft Microfinance: A Welfare Financing System",
      bn: "সফট মাইক্রোফাইন্যান্স: একটি কল্যাণমূলক অর্থায়ন ব্যবস্থা",
    },
    excerpt: {
      en: "Bangla feature detailing the principles and community safeguards of Agroho Society's welfare-financing framework.",
      bn: "আগ্রহ সোসাইটির কল্যাণমূলক অর্থায়ন ব্যবস্থার মূলনীতি ও কমিউনিটি সুরক্ষা নিয়ে দৈনিক ইত্তেফাকে প্রকাশিত নিবন্ধ।",
    },
    urlPlaceholder: "https://epaper.ittefaq.com.bd/m/384713/6783e0d7d7f17",
  },
  {
    id: "pub-10",
    category: "blog",
    source: { en: "The Bangladesh Today", bn: "দ্য বাংলাদেশ টুডে" },
    date: { en: "Jan 10, 2025", bn: "১০ জানুয়ারি ২০২৫" },
    title: {
      en: "Soft Microfinance: Empathetic Lending",
      bn: "সফট মাইক্রোফাইন্যান্স: সহানুভূতিশীল ঋণব্যবস্থা",
    },
    excerpt: {
      en: "Case for hardship waivers, flexible repayment, and empathy-driven community finance.",
      bn: "কিস্তি মওকুফ, নমনীয় পরিশোধ ও মানবিক অর্থায়নের প্রয়োজনীয়তা নিয়ে মতামত।",
    },
    urlPlaceholder: "https://epaper.thebangladeshtoday.com/edition/2025-01-10/7849",
  },
  {
    id: "pub-11",
    category: "blog",
    source: { en: "Daily Sun", bn: "ডেইলি সান" },
    date: { en: "Dec 17, 2024", bn: "১৭ ডিসেম্বর ২০২৪" },
    title: {
      en: "Reimagining Microfinance: A Shift to the Soft Approach",
      bn: "ক্ষুদ্রঋণের পুনর্গঠন: সফট পদ্ধতির দিকে যাত্রা",
    },
    excerpt: {
      en: "Re-examining conventional high-interest microcredit and proposing a humane alternative.",
      bn: "প্রচলিত উচ্চ সুদের ক্ষুদ্রঋণের সীমাবদ্ধতা ও মানবিক বিকল্প প্রস্তাবনা।",
    },
    urlPlaceholder: "https://www.daily-sun.com/post/782545",
  },
  {
    id: "pub-12",
    category: "blog",
    source: { en: "New Age", bn: "নিউ এজ" },
    date: { en: "Nov 12, 2024", bn: "১২ নভেম্বর ২০২৪" },
    title: {
      en: "Soft microfinance: an implementation model",
      bn: "সফট মাইক্রোফাইন্যান্স: একটি বাস্তবায়ন মডেল",
    },
    excerpt: {
      en: "Field implementation blueprint detailing governance, fee caps, and bundled community services.",
      bn: "মাঠ পর্যায়ে বাস্তবায়নের রূপরেখা, সার্ভিস ফি সীমা ও সহায়ক সেবার সমন্বয়।",
    },
    urlPlaceholder:
      "https://www.newagebd.net/post/opinion/250029/soft-microfinance-an-implementation-model",
  },
  {
    id: "pub-13",
    category: "news",
    source: { en: "The New Nation & Daily Sun", bn: "দ্য নিউ নেশন ও ডেইলি সান" },
    date: { en: "Oct 23, 2024", bn: "২৩ অক্টোবর ২০২৪" },
    title: {
      en: "Soft Microfinance — A Welfare Financing",
      bn: "সফট মাইক্রোফাইন্যান্স — একটি কল্যাণমুখী অর্থায়ন",
    },
    excerpt: {
      en: "Media coverage introducing the Soft Microfinance framework and its pilot rollout in Bangladesh.",
      bn: "বাংলাদেশে সফট মাইক্রোফাইন্যান্স কাঠামো ও এর পাইলট কার্যক্রম নিয়ে প্রকাশিত প্রতিবেদন।",
    },
    urlPlaceholder: "https://dailynewnation.com/soft-microfinance-a-welfare-financing/",
  },
  {
    id: "pub-14",
    category: "blog",
    source: { en: "The Financial Express", bn: "দ্য ফিন্যান্সিয়াল এক্সপ্রেস" },
    date: { en: "Dec 19, 2017", bn: "১৯ ডিসেম্বর ২০১৭" },
    title: {
      en: "Influx of Rohingya refugees entails a serious burden on the economy",
      bn: "রোহিঙ্গা শরণার্থী সংকট ও অর্থনৈতিক প্রভাব",
    },
    excerpt: {
      en: "Economic and humanitarian policy analysis published in The Financial Express.",
      bn: "দ্য ফিন্যান্সিয়াল এক্সপ্রেসে প্রকাশিত অর্থনৈতিক ও মানবিক নীতি বিশ্লেষণ।",
    },
    urlPlaceholder:
      "https://thefinancialexpress.com.bd/views/views/influx-of-rohingya-refugees-entails-a-serious-burden-on-the-economy-1513519560",
  },
  {
    id: "pub-15",
    category: "pdf",
    source: { en: "IRC WASH", bn: "আইআরসি ওয়াশ" },
    date: { en: "2014", bn: "২০১৪" },
    title: {
      en: "Sanitation demand and supply in rural Bangladesh: rapid assessment to identify supply chain challenges",
      bn: "গ্রামীণ বাংলাদেশে স্যানিটেশন চাহিদা ও সরবরাহ: সাপ্লাই চেইন চ্যালেঞ্জ মূল্যায়ন",
    },
    excerpt: {
      en: "Rapid assessment case study by E. Baetings, S. Farhat Ubaid, and R. Haque (IRC WASH, 2014).",
      bn: "ই. বেটিংস, এস. ফারহাত উবায়েদ এবং আর. হক রচিত গ্রামীণ স্যানিটেশন গবেষণা প্রতিবেদন (IRC WASH, ২০১৪)।",
    },
    urlPlaceholder:
      "http://www.ircwash.org/sites/default/files/case%20study%20bracwash%20sanitation%20demand.pdf",
  },
  {
    id: "pub-16",
    category: "pdf",
    source: { en: "WASH Conference (Brisbane)", bn: "ওয়াশ কনফারেন্স (ব্রিসবেন)" },
    date: { en: "2014", bn: "২০১৪" },
    title: {
      en: "Making profit from faecal sludge: BRAC WASH Initiative",
      bn: "বর্জ্য ব্যবস্থাপনা থেকে অর্থনৈতিক মূল্য সৃষ্টি: ব্র্যাক ওয়াশ উদ্যোগ",
    },
    excerpt: {
      en: "Conference paper by SF Ubaid, D Dey, B Kabir, and ATMR Haque presented at WASH Conference 2014, Brisbane, Australia.",
      bn: "২০১৪ সালে অস্ট্রেলিয়ার ব্রিসবেনে ওয়াশ কনফারেন্সে উপস্থাপিত গবেষণাপত্র।",
    },
    urlPlaceholder: "#",
  },
];
