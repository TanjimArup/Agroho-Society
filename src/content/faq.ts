import type { Locale } from "@/context/LanguageContext";

export interface FaqItem {
  id: string;
  category: Record<Locale, string>;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: { en: "Organization", bn: "সংস্থা" },
    question: {
      en: "Where does Agroho Society operate?",
      bn: "আগ্রহ সোসাইটি কোথায় কাজ করে?",
    },
    answer: {
      en: "Agroho Society was founded in 2018 and is headquartered at Shyamoli, Dhaka, Bangladesh. With 50+ staff and 500+ volunteers, our programmes operate across Dhaka, Gazipur, Narayanganj, Cumilla, Habiganj, Jhenaidah, Bogura, Chattogram, and Gaibandha.",
      bn: "আগ্রহ সোসাইটি ২০১৮ সালে প্রতিষ্ঠিত এবং ঢাকার শ্যামলীতে অবস্থিত। ৫০+ কর্মী ও ৫০০+ স্বেচ্ছাসেবকের মাধ্যমে আমাদের কর্মসূচি ঢাকা, গাজীপুর, নারায়ণগঞ্জ, কুমিল্লা, হবিগঞ্জ, ঝিনাইদহ, বগুড়া, চট্টগ্রাম ও গাইবান্ধা জুড়ে পরিচালিত হয়।",
    },
  },
  {
    id: "faq-2",
    category: { en: "Programs", bn: "কর্মসূচি" },
    question: {
      en: "What are the four core thematic pillars?",
      bn: "চারটি মূল কর্মক্ষেত্র কী কী?",
    },
    answer: {
      en: "Mobile Hospitals & Community Health (Programme), Safe Water Supply (Programme), Inclusive Finance (Pilot), and Women-Led Enterprise & Circularity (Programme Design).",
      bn: "ভ্রাম্যমাণ হাসপাতাল ও কমিউনিটি স্বাস্থ্যসেবা (কর্মসূচি), নিরাপদ পানি সরবরাহ (কর্মসূচি), অন্তর্ভুক্তিমূলক অর্থায়ন (পাইলট) এবং নারী-নেতৃত্বাধীন উদ্যোগ ও সার্কুলারিটি (পরিকল্পনা পর্যায়)।",
    },
  },
  {
    id: "faq-3",
    category: { en: "Donations", bn: "অনুদান" },
    question: {
      en: "How can donors contribute to Agroho Society?",
      bn: "দাতারা কীভাবে আগ্রহ সোসাইটিতে অনুদান দিতে পারবেন?",
    },
    answer: {
      en: "We are finalizing our direct NGO bank transfer details so donors can select a specific cause, transfer directly, and upload their payment receipt for verification via hello.agroho@gmail.com. Please reach out to hello.agroho@gmail.com or 0241025895 for immediate donor coordination.",
      bn: "দাতারা যাতে নির্দিষ্ট কর্মসূচি নির্বাচন করে সরাসরি ব্যাংক ট্রান্সফারের মাধ্যমে অনুদান দিতে পারেন এবং পেমেন্ট রসিদ আপলোড করে hello.agroho@gmail.com-এ পাঠাতে পারেন, সেজন্য ব্যাংক বিবরণ চূড়ান্ত করা হচ্ছে। তাৎক্ষণিক যোগাযোগের জন্য hello.agroho@gmail.com বা 0241025895 নম্বরে যোগাযোগ করুন।",
    },
  },
  {
    id: "faq-4",
    category: { en: "Get Involved", bn: "যুক্ত হওয়া" },
    question: {
      en: "How can volunteers, CSR sponsors, or NGOs collaborate?",
      bn: "স্বেচ্ছাসেবক, সিএসআর স্পনসর বা এনজিও কীভাবে যুক্ত হতে পারেন?",
    },
    answer: {
      en: "Open the Get Involved modal from the header, landing page, or contact page to select your role and share collaboration details, or contact our Shyamoli office directly.",
      bn: "হেডার, হোমপেজ বা যোগাযোগ পাতা থেকে 'যুক্ত হোন' ফর্ম খুলে আপনার ভূমিকা নির্বাচন করে আবেদন পাঠাতে পারেন, অথবা শ্যামলী কার্যালয়ে সরাসরি যোগাযোগ করতে পারেন।",
    },
  },
];
