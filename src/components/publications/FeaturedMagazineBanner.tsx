"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, Download, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { assetPath } from "@/lib/assets";

export interface MagazineIssue {
  id: string;
  issueLabel: Record<"en" | "bn", string>;
  title: Record<"en" | "bn", string>;
  description: Record<"en" | "bn", string>;
  highlights: Record<"en" | "bn", string[]>;
  /** Path under /public (e.g. "/images/magazine-cover-1.jpg"). Leave empty for live PDF page-1 preview. */
  coverImage: string;
  /** Path under /public (e.g. "/publications/Stairs.pdf"). */
  pdfUrl: string;
}

const MAGAZINES: MagazineIssue[] = [
  {
    id: "stairs-jul-sep-2026",
    issueLabel: {
      en: "Issue 02 · Jul–Sep 2026",
      bn: "সংখ্যা ০২ · জুলাই–সেপ্টেম্বর ২০২৬",
    },
    title: {
      en: "Stairs — The Agroho Quarterly",
      bn: "স্টেয়ার্স — আগ্রহ ত্রৈমাসিক",
    },
    description: {
      en: "An 8-page quarterly chronicle featuring a message from our founder, field stories from tea garden and Barogaon communities, top project outcomes, and MHM partnerships across 10 RMG factories.",
      bn: "প্রতিষ্ঠাতার বার্তা, চা-বাগান ও বারোগাঁও কমিউনিটির বাস্তব গল্প, শীর্ষ তিনটি প্রকল্পের ফলাফল এবং ১০টি পোশাক কারখানায় MHM অংশীদারিত্ব নিয়ে ৮ পৃষ্ঠার ত্রৈমাসিক প্রকাশনা।",
    },
    highlights: {
      en: [
        "Voices from the field: Devi Hajra on mobile hospital care reaching 500,000+ people",
        "Case story: From Rain to Relief — 10,000L UV-purified rainwater harvesting in Barogaon",
        "Ongoing project: MHM Phase 3 launched across 10 RMG & textile factories",
      ],
      bn: [
        "মাঠের গল্প: ৫,০০,০০০+ মানুষের কাছে ভ্রাম্যমাণ হাসপাতালের সেবা ও দেবী হাজরার অভিজ্ঞতা",
        "কেস স্টোরি: বারোগাঁওয়ে ১০,০০০ লিটার ইউভি-পরিশোধিত বৃষ্টির পানি সংরক্ষণ প্রকল্প",
        "চলমান উদ্যোগ: ১০টি পোশাক ও টেক্সটাইল কারখানায় MHM তৃতীয় পর্যায় শুরু",
      ],
    },
    coverImage: "",
    pdfUrl: "/publications/Stairs_Jul-Sep 2026.pdf",
  },
  {
    id: "stairs-edition-1",
    issueLabel: {
      en: "Issue 01 · Inaugural Edition",
      bn: "সংখ্যা ০১ · প্রথম প্রকাশনা",
    },
    title: {
      en: "Stairs — Agroho Magazine",
      bn: "স্টেয়ার্স — আগ্রহ ম্যাগাজিন",
    },
    description: {
      en: "The inaugural edition of Stairs capturing Agroho Society's community-led work across mobile healthcare, safe water supply, and grassroots resilience.",
      bn: "ভ্রাম্যমাণ স্বাস্থ্যসেবা, নিরাপদ পানি সরবরাহ এবং তৃণমূল সক্ষমতা নিয়ে স্টেয়ার্স ম্যাগাজিনের প্রথম প্রকাশনা।",
    },
    highlights: {
      en: [
        "Community-led impact stories from across Bangladesh",
        "Programme highlights in health and safe water supply",
      ],
      bn: [
        "বাংলাদেশ জুড়ে কমিউনিটি-নেতৃত্বাধীন কাজের গল্প",
        "স্বাস্থ্যসেবা ও নিরাপদ পানি সরবরাহের মূল কার্যক্রম",
      ],
    },
    coverImage: "",
    pdfUrl: "/publications/Stairs.pdf",
  },
];

function resolvePdfHref(pdfUrl: string) {
  return encodeURI(assetPath(pdfUrl));
}

export function FeaturedMagazineBanner() {
  const { locale } = useLanguage();
  const isBn = locale === "bn";
  const [activeIssue, setActiveIssue] = useState<MagazineIssue | null>(null);

  const featured = MAGAZINES[0];
  const featuredPdfHref = resolvePdfHref(featured.pdfUrl);

  useEffect(() => {
    if (!activeIssue) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIssue(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIssue]);

  const activePdfHref = activeIssue ? resolvePdfHref(activeIssue.pdfUrl) : "";

  return (
    <div className="space-y-12">
      {/* #1 Featured Latest Issue Banner */}
      <section
        aria-labelledby="featured-magazine-heading"
        className="rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] p-6 sm:p-8 lg:p-10"
      >
        <div className="grid items-start gap-8 md:grid-cols-12 lg:gap-12">
          <div className="md:sticky md:top-24 md:col-span-5 lg:col-span-4">
            <button
              type="button"
              onClick={() => setActiveIssue(featured)}
              aria-label={
                isBn ? "ম্যাগাজিন রিডার খুলুন" : "Open magazine reader"
              }
              className="group relative mx-auto block aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[var(--surface-primary)] shadow-[0_18px_40px_-20px_rgba(14,28,24,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] cursor-pointer"
            >
              <iframe
                src={`${featuredPdfHref}#page=1&view=Fit&toolbar=0&navpanes=0&scrollbar=0`}
                title={featured.title[locale]}
                tabIndex={-1}
                aria-hidden="true"
                className="pointer-events-none h-full w-full border-0"
              />
              <span aria-hidden="true" className="absolute inset-0" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-[#0E1C18]/85 py-2.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {isBn ? "অনলাইনে পড়ুন" : "Read Online"}
              </span>
            </button>
          </div>

          <div className="space-y-5 md:col-span-7 lg:col-span-8">
            <p className="text-sm font-semibold text-[var(--accent)]">
              {isBn ? "সর্বশেষ সংখ্যা · " : "Latest Issue · "}
              {featured.issueLabel[locale]}
            </p>
            <h2
              id="featured-magazine-heading"
              className={`text-3xl font-bold text-[var(--text-primary)] sm:text-4xl ${
                isBn
                  ? "leading-[1.22] tracking-[-0.01em]"
                  : "leading-[1.08] tracking-[0.005em]"
              }`}
            >
              {featured.title[locale]}
            </h2>
            <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]">
              {featured.description[locale]}
            </p>

            <ul className="space-y-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--text-primary)]">
              {featured.highlights[locale].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveIssue(featured)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {isBn ? "অনলাইনে পড়ুন" : "Read Online"}
              </button>

              <a
                href={featuredPdfHref}
                download
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-primary)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--surface-hover)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {isBn ? "PDF ডাউনলোড করুন" : "Download PDF"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* #3 Editorial Magazine Shelf (Multiple Issues) */}
      <section aria-labelledby="magazine-shelf-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3
            id="magazine-shelf-heading"
            className={`text-2xl font-bold text-[var(--text-primary)] ${
              isBn ? "leading-[1.22]" : "leading-[1.15] tracking-[-0.015em]"
            }`}
          >
            {isBn ? "স্টেয়ার্স ম্যাগাজিন সংগ্রহ" : "Stairs Magazine Shelf"}
          </h3>
          <span className="text-sm tabular-nums text-[var(--text-muted)]">
            {isBn
              ? `${MAGAZINES.length}টি সংখ্যা`
              : `${MAGAZINES.length} issues`}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-6 border-b border-[var(--border-strong)] pb-8 lg:grid-cols-4 lg:gap-8">
          {MAGAZINES.map((issue) => {
            const pdfHref = resolvePdfHref(issue.pdfUrl);
            return (
              <article key={issue.id} className="group flex flex-col gap-3">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-secondary)] shadow-[0_10px_24px_-16px_rgba(14,28,24,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                  <iframe
                    src={`${pdfHref}#page=1&view=Fit&toolbar=0&navpanes=0&scrollbar=0`}
                    title={issue.title[locale]}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="pointer-events-none h-full w-full border-0"
                  />
                  {/* Clickable backdrop opens reader */}
                  <button
                    type="button"
                    onClick={() => setActiveIssue(issue)}
                    aria-label={`${isBn ? "পড়ুন" : "Read"} ${issue.title[locale]}`}
                    className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]"
                  />

                  {/* Hover actions overlay */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-gradient-to-t from-[#0E1C18]/95 via-[#0E1C18]/80 to-transparent px-3 pb-3 pt-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
                    <button
                      type="button"
                      onClick={() => setActiveIssue(issue)}
                      className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-sm bg-[var(--accent)] px-3 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-hover)] cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {isBn ? "পড়ুন" : "Read"}
                    </button>
                    <a
                      href={pdfHref}
                      download
                      className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-sm border border-white/30 bg-[#0E1C18]/70 px-3 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/20"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      {isBn ? "ডাউনলোড" : "PDF"}
                    </a>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-[var(--accent)]">
                    {issue.issueLabel[locale]}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveIssue(issue)}
                    className="text-left text-sm font-bold leading-snug text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent)] cursor-pointer"
                  >
                    {issue.title[locale]}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* #2 In-Page PDF Reader Modal */}
      {activeIssue && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeIssue.title[locale]}
          data-lenis-prevent
          onClick={() => setActiveIssue(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1C18]/90 p-3 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-white/15 bg-[var(--surface-primary)] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[var(--accent)]">
                  {activeIssue.issueLabel[locale]}
                </p>
                <h3 className="truncate text-base font-bold text-[var(--text-primary)]">
                  {activeIssue.title[locale]}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={activePdfHref}
                  download
                  className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[var(--accent)] px-3.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    {isBn ? "ডাউনলোড" : "Download"}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveIssue(null)}
                  aria-label={isBn ? "রিডার বন্ধ করুন" : "Close reader"}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border)] bg-[var(--surface-primary)] text-[var(--text-primary)] transition-colors duration-200 hover:bg-[var(--surface-hover)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[var(--surface-secondary)]">
              <iframe
                src={`${activePdfHref}#view=FitH`}
                title={activeIssue.title[locale]}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
