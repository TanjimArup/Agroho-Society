"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { PROGRAMS } from "@/content/programs";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { assetPath } from "@/lib/assets";

export function Footer() {
  const { locale, t } = useLanguage();
  const { openVolunteerModal } = useModal();

  return (
    <footer className="border-t border-white/10 bg-[#0E1C18] text-[#E6ECE9]">
      <div className="mx-auto w-full px-5 py-14 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EAF1EC] ring-1 ring-white/20">
                <img
                  src={assetPath("/images/logo.jpg")}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full scale-[1.2] object-cover"
                />
              </span>
              <span className="text-xl font-bold tracking-[-0.03em] text-white">
                {t.brand.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#B7C6C0]">
              {t.footer.missionSummary}
            </p>
            <p className="text-sm text-[#8CA099]">{t.brand.founderLabel}</p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.navigationHeading}
            </h2>
            <ul className="space-y-2 text-sm text-[#B7C6C0]">
              <li>
                <Link href="/" className="hover:text-white transition-colors duration-200">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors duration-200">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-white transition-colors duration-200">
                  {t.nav.publications}
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors duration-200">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors duration-200">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openVolunteerModal}
                  className="hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  {t.footer.getInvolvedLink}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.programsHeading}
            </h2>
            <ul className="space-y-2 text-sm text-[#B7C6C0]">
              {PROGRAMS.map((program) => (
                <li key={program.slug}>
                  <Link
                    href={`/programs/${program.slug}`}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {program.title[locale]}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/donate"
                  className="font-medium text-[#7AD6BA] hover:text-white transition-colors duration-200"
                >
                  {t.footer.donateLink}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.contactHeading}
            </h2>
            <div className="space-y-2 text-sm text-[#B7C6C0]">
              <p>{t.footer.addressPlaceholder}</p>
              <p>
                <a
                  href={`mailto:${t.footer.emailPlaceholder}`}
                  className="hover:text-white transition-colors duration-200"
                >
                  {t.footer.emailPlaceholder}
                </a>
              </p>
              <p className="tabular-nums">
                <a
                  href={`tel:${t.footer.phonePlaceholder}`}
                  className="hover:text-white transition-colors duration-200"
                >
                  {t.footer.phonePlaceholder}
                </a>
              </p>
              <p className="text-[#8CA099]">{t.footer.registrationPlaceholder}</p>
            </div>
            <div className="pt-2">
              <LanguageSwitcher tone="dark" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[#8CA099] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p>{t.brand.headquarters}</p>
        </div>
      </div>
    </footer>
  );
}
