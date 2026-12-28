"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/Button";
import { assetPath } from "@/lib/assets";

export function Navbar() {
  const { t } = useLanguage();
  const { openVolunteerModal } = useModal();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    let ticking = false;

    const updateScroll = () => {
      const current = window.scrollY;
      const previous = lastScrollYRef.current;

      setScrolled(current > 36);

      if (current > previous && current > 150) {
        setHidden(true);
      } else if (current < previous || current <= 150) {
        setHidden(false);
      }

      lastScrollYRef.current = current;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/programs", label: t.nav.programs },
    { href: "/publications", label: t.nav.publications },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];

  const isHome = pathname === "/";
  const overHero = isHome && !scrolled && !mobileOpen;
  const isHidden = hidden && !mobileOpen;

  return (
    <header
      className={`${
        isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
      } z-40 w-full transition-[transform,opacity,background-color,border-color,color] duration-300 ease-in-out will-change-transform ${
        isHidden ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
      } ${
        overHero
          ? "border-b border-transparent bg-gradient-to-b from-[#0E1C18]/92 via-[#0E1C18]/65 to-transparent text-white [text-shadow:0_1px_2px_rgba(14,28,24,0.75)]"
          : "border-b border-[var(--border)] bg-[var(--surface-primary)]/95 text-[var(--text-primary)] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full items-center justify-between gap-4 px-5 sm:px-8 lg:w-[76%] lg:max-w-[1680px] lg:px-0">
        <Link
          href="/"
          className={`flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            overHero
              ? "text-white focus-visible:outline-white"
              : "text-[var(--text-primary)] focus-visible:outline-[var(--accent)]"
          }`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EAF1EC] ring-1 transition-colors duration-200 ${
              overHero ? "ring-white/30" : "ring-black/10"
            }`}
          >
            <img
              src={assetPath("/images/logo.jpg")}
              alt=""
              aria-hidden="true"
              className="h-full w-full scale-[1.2] object-cover"
            />
          </span>
          <span className="text-[18px] font-bold tracking-[-0.02em] whitespace-nowrap">
            {t.brand.name}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden xl:flex h-full items-stretch gap-6">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative inline-flex h-full items-center whitespace-nowrap text-[13.5px] font-semibold tracking-[0.005em] transition-colors duration-200 ${
                  overHero
                    ? isActive
                      ? "text-white"
                      : "text-white/85 hover:text-white"
                    : isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-center transition-transform duration-200 ${
                    overHero ? "bg-[#38A891]" : "bg-[var(--accent)]"
                  } ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:flex shrink-0 items-center gap-3">
          <LanguageSwitcher tone={overHero ? "dark" : "light"} />
          <ThemeToggle tone={overHero ? "dark" : "light"} />
          <button
            type="button"
            onClick={openVolunteerModal}
            className={`inline-flex h-8.5 items-center justify-center rounded-sm border px-3 text-[12.5px] font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap ${
              overHero
                ? "border-white/35 bg-transparent text-white hover:bg-white/10"
                : "border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"
            }`}
          >
            {t.nav.getInvolved}
          </button>
          <Link
            href="/donate"
            className={`inline-flex h-8.5 items-center justify-center rounded-sm px-3.5 text-[12.5px] font-bold uppercase tracking-[0.03em] transition-colors duration-200 whitespace-nowrap ${
              overHero
                ? "bg-white text-[#0E1C18] hover:bg-[#0C4F43] hover:text-white"
                : "bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
            }`}
          >
            {t.nav.donate}
          </Link>
        </div>

        <div className="flex xl:hidden items-center gap-2">
          <LanguageSwitcher tone={overHero ? "dark" : "light"} />
          <ThemeToggle tone={overHero ? "dark" : "light"} />
          <button
            type="button"
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors duration-200 cursor-pointer ${
              overHero
                ? "border-white/30 bg-[#0E1C18]/40 text-white"
                : "border-[var(--border)] bg-[var(--surface-primary)] text-[var(--text-primary)]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-[var(--border)] bg-[var(--surface-primary)] px-4 pb-5 pt-3 text-[var(--text-primary)] sm:px-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-sm px-3 py-2.5 text-base font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-[var(--surface-secondary)] text-[var(--accent)]"
                      : "text-[var(--text-primary)] hover:bg-[var(--surface-secondary)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--border)] pt-4 sm:flex-row">
            <Button
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
              onClick={() => {
                setMobileOpen(false);
                openVolunteerModal();
              }}
            >
              {t.nav.getInvolved}
            </Button>
            <Link
              href="/donate"
              className="inline-flex h-10 w-full sm:w-auto items-center justify-center rounded-sm bg-[var(--accent)] px-5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
            >
              {t.nav.donate}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
