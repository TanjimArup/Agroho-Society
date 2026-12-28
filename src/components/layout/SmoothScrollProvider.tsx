"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Calm, authoritative editorial smooth scrolling (Lenis) wrapping the app root.
 * - Honors `prefers-reduced-motion: reduce` by falling back to native scroll.
 * - Supports anchor links (`#id`), route resets, and browser back/forward restoration.
 * - Automatically pauses Lenis while any modal/reader locks `document.body.style.overflow`.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.0,
      anchors: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Track browser back/forward so we respect scroll restoration on popstate.
    const onPopState = () => {
      isPopStateRef.current = true;
    };
    window.addEventListener("popstate", onPopState);

    // Pause inertial scrolling whenever a modal/reader locks body scroll.
    const syncBodyLock = () => {
      const isLocked = document.body.style.overflow === "hidden";
      if (isLocked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    const observer = new MutationObserver(syncBodyLock);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });
    syncBodyLock();

    return () => {
      observer.disconnect();
      window.removeEventListener("popstate", onPopState);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset to top on forward client navigation (preserve hash jumps & back/forward).
  useEffect(() => {
    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }
    if (window.location.hash) return;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return <>{children}</>;
}
