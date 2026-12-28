"use client";

import React, { useMemo, useState } from "react";
import { Building2, Droplets, HandCoins, MapPin, Stethoscope, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ScrollReveal, TypingHeadline } from "@/components/ui/ScrollReveal";
import {
  BANGLADESH_DISTRICTS,
  BANGLADESH_VIEWBOX,
  type DistrictShape,
} from "./bangladeshDistricts";

type Locale = "en" | "bn";

type DistrictId =
  | "dhaka"
  | "gazipur"
  | "narayanganj"
  | "comilla"
  | "habiganj"
  | "jhenaidah"
  | "bogra"
  | "chittagong"
  | "gaibandha";

interface ActiveDistrictMeta {
  id: DistrictId;
  division: Record<Locale, string>;
  name: Record<Locale, string>;
  clusterType: Record<Locale, string>;
  /** 1 = High (Core RMG Belt & HQ), 2 = Medium (Regional Hub), 3 = Focused (Community/Char) */
  tier: 1 | 2 | 3;
  heatRadius: number;
  heatOpacity: number;
  labelOffset?: { dx: number; dy: number; anchor: "start" | "end" | "middle" };
  focusSummary: Record<Locale, string>;
  pillars: Array<"health" | "water" | "finance" | "mhm">;
}

const ACTIVE_DISTRICTS: ActiveDistrictMeta[] = [
  {
    id: "dhaka",
    division: { en: "Dhaka Division", bn: "ঢাকা বিভাগ" },
    name: { en: "Dhaka", bn: "ঢাকা" },
    clusterType: { en: "Headquarters & RMG Belt", bn: "প্রধান কার্যালয় ও পোশাক শিল্পাঞ্চল" },
    tier: 1,
    heatRadius: 78,
    heatOpacity: 0.72,
    labelOffset: { dx: -14, dy: 4, anchor: "end" },
    focusSummary: {
      en: "Headquartered in Shyamoli, Dhaka 1207. Core hub for Mobile Hospitals, Safe Water Supply, MHM workplace interventions, and Citizen Scientist water monitoring in Savar and industrial areas.",
      bn: "ঢাকা ১২০৭-এর শ্যামলীতে প্রধান কার্যালয়। সাভার ও শিল্পাঞ্চলে ভ্রাম্যমাণ হাসপাতাল, নিরাপদ পানি সরবরাহ, MHM এবং নাগরিক বিজ্ঞানী পানি পর্যবেক্ষণের মূল কেন্দ্র।",
    },
    pillars: ["health", "water", "mhm"],
  },
  {
    id: "gazipur",
    division: { en: "Dhaka Division", bn: "ঢাকা বিভাগ" },
    name: { en: "Gazipur", bn: "গাজীপুর" },
    clusterType: { en: "RMG & Industrial Belt", bn: "পোশাক ও টেক্সটাইল শিল্পাঞ্চল" },
    tier: 1,
    heatRadius: 68,
    heatOpacity: 0.65,
    labelOffset: { dx: 12, dy: -6, anchor: "start" },
    focusSummary: {
      en: "Major RMG and textile manufacturing belt served through factory-gate mobile clinic visits, workplace WASH & MHM programmes, and safe drinking water initiatives.",
      bn: "কারখানা সংলগ্ন ভ্রাম্যমাণ ক্লিনিক সেবা, কর্মক্ষেত্রে MHM ও নিরাপদ পানি সরবরাহের মাধ্যমে পোশাক ও টেক্সটাইল শ্রমিকদের সহায়তা।",
    },
    pillars: ["health", "water", "mhm"],
  },
  {
    id: "narayanganj",
    division: { en: "Dhaka Division", bn: "ঢাকা বিভাগ" },
    name: { en: "Narayanganj", bn: "নারায়ণগঞ্জ" },
    clusterType: { en: "RMG Belt & Finance Pilot", bn: "শিল্পাঞ্চল ও অর্থায়ন পাইলট" },
    tier: 1,
    heatRadius: 64,
    heatOpacity: 0.62,
    labelOffset: { dx: 12, dy: 14, anchor: "start" },
    focusSummary: {
      en: "Key industrial cluster covering Rupganj and surrounding areas — combining Mobile Hospitals, Safe Water Supply, and the Inclusive Finance field pilot.",
      bn: "রূপগঞ্জ ও আশেপাশের শিল্পাঞ্চলে ভ্রাম্যমাণ হাসপাতাল, নিরাপদ পানি সরবরাহ এবং অন্তর্ভুক্তিমূলক অর্থায়ন পাইলট কার্যক্রম।",
    },
    pillars: ["health", "water", "finance", "mhm"],
  },
  {
    id: "habiganj",
    division: { en: "Sylhet Division", bn: "সিলেট বিভাগ" },
    name: { en: "Habiganj", bn: "হবিগঞ্জ" },
    clusterType: { en: "Tea Garden Communities", bn: "চা-বাগান জনগোষ্ঠী" },
    tier: 2,
    heatRadius: 56,
    heatOpacity: 0.5,
    labelOffset: { dx: 10, dy: 4, anchor: "start" },
    focusSummary: {
      en: "Hard-to-reach tea garden and ethnic minority communities receiving free mobile hospital consultations, medicines, and preventative health screenings.",
      bn: "দুর্গম চা-বাগান ও ক্ষুদ্র নৃগোষ্ঠীর জন্য বিনামূল্যে ভ্রাম্যমাণ হাসপাতালের চিকিৎসা পরামর্শ, ওষুধ ও প্রাথমিক স্বাস্থ্য পরীক্ষা।",
    },
    pillars: ["health"],
  },
  {
    id: "comilla",
    division: { en: "Chattogram Division", bn: "চট্টগ্রাম বিভাগ" },
    name: { en: "Cumilla", bn: "কুমিল্লা" },
    clusterType: { en: "Community Cluster", bn: "কমিউনিটি ক্লাস্টার" },
    tier: 2,
    heatRadius: 56,
    heatOpacity: 0.48,
    labelOffset: { dx: 12, dy: 4, anchor: "start" },
    focusSummary: {
      en: "Integrated community outreach addressing public health, safe drinking water access, and local socioeconomic challenges.",
      bn: "জনস্বাস্থ্য, নিরাপদ পানীয় জলের প্রাপ্যতা এবং স্থানীয় আর্থ-সামাজিক চ্যালেঞ্জ মোকাবিলায় সমন্বিত কমিউনিটি কার্যক্রম।",
    },
    pillars: ["health", "water"],
  },
  {
    id: "chittagong",
    division: { en: "Chattogram Division", bn: "চট্টগ্রাম বিভাগ" },
    name: { en: "Chattogram", bn: "চট্টগ্রাম" },
    clusterType: { en: "Industrial & Coastal Belt", bn: "শিল্প ও উপকূলীয় অঞ্চল" },
    tier: 2,
    heatRadius: 62,
    heatOpacity: 0.52,
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
    focusSummary: {
      en: "Development interventions across industrial and underserved communities focusing on safe drinking water and public health resilience.",
      bn: "শিল্পাঞ্চল ও সুবিধাবঞ্চিত জনগোষ্ঠীর জন্য নিরাপদ পানি সরবরাহ এবং জনস্বাস্থ্য উন্নয়নে কার্যক্রম।",
    },
    pillars: ["health", "water"],
  },
  {
    id: "jhenaidah",
    division: { en: "Khulna Division", bn: "খুলনা বিভাগ" },
    name: { en: "Jhenaidah", bn: "ঝিনাইদহ" },
    clusterType: { en: "Community Cluster", bn: "কমিউনিটি ক্লাস্টার" },
    tier: 3,
    heatRadius: 50,
    heatOpacity: 0.42,
    labelOffset: { dx: -10, dy: 4, anchor: "end" },
    focusSummary: {
      en: "Community-based safe water, hygiene, and development outreach serving underserved households facing water quality challenges.",
      bn: "পানির গুণগত মানের সংকটে থাকা সুবিধাবঞ্চিত পরিবারের জন্য কমিউনিটিভিত্তিক নিরাপদ পানি ও স্বাস্থ্যবিধি কার্যক্রম।",
    },
    pillars: ["water", "health"],
  },
  {
    id: "bogra",
    division: { en: "Rajshahi Division", bn: "রাজশাহী বিভাগ" },
    name: { en: "Bogura", bn: "বগুড়া" },
    clusterType: { en: "Northern Hub", bn: "উত্তরাঞ্চলীয় কেন্দ্র" },
    tier: 2,
    heatRadius: 54,
    heatOpacity: 0.46,
    labelOffset: { dx: -12, dy: 4, anchor: "end" },
    focusSummary: {
      en: "Underserved communities reached through integrated safe water supply, community health, and household resilience initiatives.",
      bn: "নিরাপদ পানি সরবরাহ, কমিউনিটি স্বাস্থ্য এবং পরিবারের সক্ষমতা বৃদ্ধির সমন্বিত উদ্যোগ।",
    },
    pillars: ["water", "health"],
  },
  {
    id: "gaibandha",
    division: { en: "Rangpur Division", bn: "রংপুর বিভাগ" },
    name: { en: "Gaibandha", bn: "গাইবান্ধা" },
    clusterType: { en: "Riverine Char Areas", bn: "চরাঞ্চল জনগোষ্ঠী" },
    tier: 3,
    heatRadius: 52,
    heatOpacity: 0.44,
    labelOffset: { dx: 12, dy: -2, anchor: "start" },
    focusSummary: {
      en: "Riverine char and climate-vulnerable communities facing geographic, public health, and safe water barriers.",
      bn: "ভৌগোলিক, জনস্বাস্থ্য ও নিরাপদ পানির সংকটে থাকা নদী-তীরবর্তী চরাঞ্চলের জনগোষ্ঠী।",
    },
    pillars: ["health", "water"],
  },
];

const ACTIVE_BY_ID = new Map<string, ActiveDistrictMeta>(
  ACTIVE_DISTRICTS.map((d) => [d.id, d])
);

const PILLAR_META: Record<
  "health" | "water" | "finance" | "mhm",
  { label: Record<Locale, string>; icon: typeof Stethoscope }
> = {
  health: {
    label: { en: "Mobile Hospitals", bn: "ভ্রাম্যমাণ হাসপাতাল" },
    icon: Stethoscope,
  },
  water: {
    label: { en: "Safe Water Supply", bn: "নিরাপদ পানি সরবরাহ" },
    icon: Droplets,
  },
  finance: {
    label: { en: "Inclusive Finance", bn: "অন্তর্ভুক্তিমূলক অর্থায়ন" },
    icon: HandCoins,
  },
  mhm: {
    label: { en: "MHM & Workplace Hygiene", bn: "MHM ও কর্মক্ষেত্র স্বাস্থ্যবিধি" },
    icon: Users,
  },
};

const TIER_LABEL: Record<1 | 2 | 3, Record<Locale, string>> = {
  1: { en: "Core Hub & RMG Belt", bn: "মূল কেন্দ্র ও শিল্পাঞ্চল" },
  2: { en: "Regional Cluster", bn: "আঞ্চলিক ক্লাস্টার" },
  3: { en: "Focused Outreach", bn: "বিশেষায়িত কার্যক্রম" },
};

function getDistrictFillClass(meta: ActiveDistrictMeta | undefined, isSelected: boolean): string {
  if (!meta) {
    return "fill-[#E8E2D6] dark:fill-[#1D2824]";
  }
  if (isSelected) {
    return "fill-[#B3472A] dark:fill-[#D96B4C]";
  }
  if (meta.tier === 1) {
    return "fill-[#0C4F43] dark:fill-[#2B9681]";
  }
  if (meta.tier === 2) {
    return "fill-[#2E7D6B] dark:fill-[#1F6E5D]";
  }
  return "fill-[#6EA695] dark:fill-[#195346]";
}

export function BangladeshImpactMap() {
  const { locale } = useLanguage();
  const isBn = locale === "bn";
  const [selectedId, setSelectedId] = useState<DistrictId>("dhaka");
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [showHeatmap, setShowHeatmap] = useState(true);

  const active = ACTIVE_BY_ID.get(selectedId) ?? ACTIVE_DISTRICTS[0];

  const activeGeometries = useMemo(() => {
    const map = new Map<DistrictId, DistrictShape>();
    for (const shape of BANGLADESH_DISTRICTS) {
      if (ACTIVE_BY_ID.has(shape.key)) {
        map.set(shape.key as DistrictId, shape);
      }
    }
    return map;
  }, []);

  return (
    <section
      aria-labelledby="bangladesh-impact-map-heading"
      className="border-b border-[var(--border)] bg-[var(--surface-primary)] py-16 lg:py-24"
    >
      <div className="mx-auto w-full px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <ScrollReveal yOffset={24} clipBottom={10}>
        <div className="flex flex-col items-center gap-3 text-center">
          <h2
            id="bangladesh-impact-map-heading"
            className={`text-xl font-bold text-[var(--text-primary)] sm:text-2xl lg:text-[1.75rem] ${
              isBn
                ? "leading-[1.22] tracking-[-0.01em]"
                : "leading-[1.1] tracking-[-0.02em]"
            }`}
          >
            {isBn ? (
              <TypingHeadline
                text=""
                accentText="বাংলাদেশে"
                suffixText=" আমাদের কর্মপরিধি"
              />
            ) : (
              <TypingHeadline
                text="Where we operate in "
                accentText="Bangladesh"
              />
            )}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums text-[var(--accent)] whitespace-nowrap">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {isBn ? "৯ / ৬৪ জেলায় সক্রিয়" : "9 / 64 active districts"}
            </span>
            <button
              type="button"
              onClick={() => setShowHeatmap((prev) => !prev)}
              aria-pressed={showHeatmap}
              className={`rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer ${
                showHeatmap
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border-strong)] bg-[var(--surface-secondary)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)]"
              }`}
            >
              {isBn
                ? showHeatmap
                  ? "হিটম্যাপ চালু"
                  : "হিটম্যাপ দেখান"
                : showHeatmap
                  ? "Heatmap: On"
                  : "Heatmap: Off"}
            </button>
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal yOffset={28} clipBottom={0}>
        <div className="mt-10 grid items-center gap-8 rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
          {/* Full 64-District Bangladesh SVG Map + Heatmap */}
          <div className="relative flex flex-col items-center lg:col-span-7">
            {hoveredName && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-primary)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] shadow-sm"
              >
                {hoveredName}
              </div>
            )}

            <svg
              viewBox={BANGLADESH_VIEWBOX}
              role="img"
              aria-label={
                isBn
                  ? "বাংলাদেশের সম্পূর্ণ ৬৪ জেলার মানচিত্রে আগ্রহ সোসাইটির হিটম্যাপ"
                  : "Full 64-district map of Bangladesh with Agroho Society operational heatmap"
              }
              className="h-auto w-full max-w-[540px] select-none"
            >
              <defs>
                {/* Clip heatmap plumes strictly to the real Bangladesh landmass */}
                <clipPath id="bd-land-clip">
                  {BANGLADESH_DISTRICTS.map((shape) => (
                    <path key={shape.key} d={shape.d} />
                  ))}
                </clipPath>

                {/* Radial Heatmap Gradients per Intensity Tier */}
                <radialGradient id="heat-tier-1" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#B3472A" stopOpacity="0.88" />
                  <stop offset="38%" stopColor="#D97A3E" stopOpacity="0.52" />
                  <stop offset="72%" stopColor="#0C4F43" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#0C4F43" stopOpacity="0" />
                </radialGradient>

                <radialGradient id="heat-tier-2" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D97A3E" stopOpacity="0.72" />
                  <stop offset="45%" stopColor="#2E7D6B" stopOpacity="0.36" />
                  <stop offset="100%" stopColor="#0C4F43" stopOpacity="0" />
                </radialGradient>

                <radialGradient id="heat-tier-3" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0C4F43" stopOpacity="0.55" />
                  <stop offset="55%" stopColor="#6EA695" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#6EA695" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Layer 1: All 64 Real District Polygons */}
              <g
                className="stroke-[var(--surface-secondary)]"
                strokeWidth="0.9"
                strokeLinejoin="round"
              >
                {BANGLADESH_DISTRICTS.map((shape) => {
                  const meta = ACTIVE_BY_ID.get(shape.key);
                  const isSelected = Boolean(meta && meta.id === selectedId);
                  const displayName = meta ? meta.name[locale] : shape.name;

                  return (
                    <path
                      key={shape.key}
                      d={shape.d}
                      onMouseEnter={() =>
                        setHoveredName(
                          meta
                            ? `${displayName} · ${TIER_LABEL[meta.tier][locale]}`
                            : shape.name
                        )
                      }
                      onMouseLeave={() => setHoveredName(null)}
                      onClick={meta ? () => setSelectedId(meta.id) : undefined}
                      className={`transition-colors duration-200 ${getDistrictFillClass(
                        meta,
                        isSelected
                      )} ${
                        meta
                          ? "cursor-pointer hover:opacity-85"
                          : "opacity-95 hover:fill-[#DDD4C4] dark:hover:fill-[#263530]"
                      }`}
                    />
                  );
                })}
              </g>

              {/* Layer 2: Clipped Operational Heatmap Plumes */}
              {showHeatmap && (
                <g
                  clipPath="url(#bd-land-clip)"
                  aria-hidden="true"
                  className="pointer-events-none"
                >
                  {ACTIVE_DISTRICTS.map((meta) => {
                    const shape = activeGeometries.get(meta.id);
                    if (!shape) return null;
                    const gradId =
                      meta.tier === 1
                        ? "url(#heat-tier-1)"
                        : meta.tier === 2
                          ? "url(#heat-tier-2)"
                          : "url(#heat-tier-3)";
                    return (
                      <circle
                        key={`heat-${meta.id}`}
                        cx={shape.cx}
                        cy={shape.cy}
                        r={meta.heatRadius}
                        fill={gradId}
                        opacity={meta.heatOpacity}
                      />
                    );
                  })}
                </g>
              )}

              {/* Layer 3: Interactive District Markers & Labels */}
              {ACTIVE_DISTRICTS.map((meta) => {
                const shape = activeGeometries.get(meta.id);
                if (!shape) return null;
                const isSelected = meta.id === selectedId;
                const offset = meta.labelOffset ?? {
                  dx: 10,
                  dy: 4,
                  anchor: "start" as const,
                };

                return (
                  <g
                    key={`pin-${meta.id}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${meta.name[locale]} — ${meta.clusterType[locale]}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(meta.id)}
                    onMouseEnter={() =>
                      setHoveredName(
                        `${meta.name[locale]} · ${TIER_LABEL[meta.tier][locale]}`
                      )
                    }
                    onMouseLeave={() => setHoveredName(null)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(meta.id);
                      }
                    }}
                    className="group cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <circle
                        cx={shape.cx}
                        cy={shape.cy}
                        r={12}
                        className="fill-[#B3472A]/20 stroke-[#B3472A] dark:stroke-[#D96B4C]"
                        strokeWidth="1.6"
                      />
                    )}
                    <circle
                      cx={shape.cx}
                      cy={shape.cy}
                      r={isSelected ? 5.8 : meta.tier === 1 ? 4.8 : 4}
                      className={`transition-transform duration-200 ${
                        isSelected
                          ? "fill-[#B3472A] stroke-white dark:fill-[#D96B4C]"
                          : "fill-[#0E1C18] stroke-white dark:fill-white dark:stroke-[#0E1C18]"
                      }`}
                      strokeWidth="1.6"
                    />
                    <text
                      x={shape.cx + offset.dx}
                      y={shape.cy + offset.dy}
                      textAnchor={offset.anchor}
                      className={`text-[10.5px] font-bold paint-order-stroke stroke-[var(--surface-secondary)] ${
                        isSelected
                          ? "fill-[#B3472A] dark:fill-[#F4A683]"
                          : "fill-[#141917] dark:fill-[#ECEAE4]"
                      }`}
                      style={{
                        paintOrder: "stroke fill",
                        strokeWidth: 3.5,
                        strokeLinejoin: "round",
                      }}
                    >
                      {meta.name[locale]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Heatmap Intensity Legend */}
            <div className="mt-4 flex w-full max-w-[380px] flex-col gap-2 text-xs text-[var(--text-muted)]">
              <div className="flex items-center justify-between font-medium">
                <span>{isBn ? "কম উপস্থিতি" : "Lower intensity"}</span>
                <span>{isBn ? "মাঝারি" : "Regional"}</span>
                <span>{isBn ? "সর্বোচ্চ (ঢাকা / RMG বেল্ট)" : "High (RMG Belt)"}</span>
              </div>
              <div
                aria-hidden="true"
                className="h-2.5 w-full rounded-full bg-gradient-to-r from-[#E8E2D6] via-[#2E7D6B] via-60% to-[#B3472A]"
              />
            </div>
          </div>

          {/* District Detail Panel & Quick Selector */}
          <div className="space-y-6 lg:col-span-5">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label={isBn ? "জেলা নির্বাচন করুন" : "Select district"}
            >
              {ACTIVE_DISTRICTS.map((district) => {
                const isSelected = district.id === selectedId;
                return (
                  <button
                    key={district.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(district.id)}
                    className={`rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                        : "border-[var(--border)] bg-[var(--surface-primary)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                    }`}
                  >
                    {district.name[locale]}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 border-t border-[var(--border)] pt-6">
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <span className="font-semibold text-[var(--accent)]">
                  {active.division[locale]}
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {active.clusterType[locale]}
                </span>
              </div>

              <h3
                className={`text-2xl font-bold text-[var(--text-primary)] sm:text-3xl ${
                  isBn ? "leading-[1.22]" : "leading-[1.12] tracking-[-0.02em]"
                }`}
              >
                {active.name[locale]}
              </h3>

              <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
                {active.focusSummary[locale]}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {active.pillars.map((pillarKey) => {
                  const meta = PILLAR_META[pillarKey];
                  const Icon = meta.icon;
                  return (
                    <span
                      key={pillarKey}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--border)] bg-[var(--surface-primary)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {meta.label[locale]}
                    </span>
                  );
                })}
              </div>

              <p className="pt-2 text-xs text-[var(--text-muted)]">
                {isBn
                  ? "মানচিত্রের সীমানা উৎস: geoBoundaries BGD ADM2 (CC BY 4.0)।"
                  : "Boundary geometry: geoBoundaries BGD ADM2 (CC BY 4.0)."}
              </p>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
