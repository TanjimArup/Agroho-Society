"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BASE_PATH } from "@/lib/assets";

type DoorPhase = "idle" | "closing" | "closed" | "opening";

const CLOSE_MS = 400;
const SETTLE_MS = 60;
const OPEN_MS = 520;
const FALLBACK_OPEN_MS = 1600;

export function CurtainDoorTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<DoorPhase>("idle");

  const phaseRef = useRef<DoorPhase>("idle");
  const pendingPathRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  phaseRef.current = phase;

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerOpen = () => {
    clearTimers();
    setPhase("opening");
    const doneTimer = window.setTimeout(() => {
      pendingPathRef.current = null;
      setPhase("idle");
    }, OPEN_MS);
    timersRef.current.push(doneTimer);
  };

  // Open the doors once the new pathname has rendered behind them.
  useEffect(() => {
    if (
      (phaseRef.current === "closed" || phaseRef.current === "closing") &&
      pendingPathRef.current &&
      pathname === pendingPathRef.current
    ) {
      const settleTimer = window.setTimeout(triggerOpen, SETTLE_MS);
      timersRef.current.push(settleTimer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Intercept internal link clicks so the doors close first, then navigate.
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      // Ignore links to the exact same page (or same page hash jump).
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      // Already mid-transition: ignore duplicate clicks.
      if (phaseRef.current !== "idle") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const normalizedBase = BASE_PATH.replace(/\/$/, "");
      const routePath =
        normalizedBase &&
        (url.pathname === normalizedBase ||
          url.pathname.startsWith(`${normalizedBase}/`))
          ? url.pathname.slice(normalizedBase.length) || "/"
          : url.pathname;

      const destination = `${routePath}${url.search}${url.hash}`;
      pendingPathRef.current = routePath;

      clearTimers();
      setPhase("closing");

      const pushTimer = window.setTimeout(() => {
        setPhase("closed");
        router.push(destination);

        // Safety fallback so doors always reopen even if navigation stalls.
        const fallbackTimer = window.setTimeout(() => {
          if (phaseRef.current === "closed" || phaseRef.current === "closing") {
            triggerOpen();
          }
        }, FALLBACK_OPEN_MS);
        timersRef.current.push(fallbackTimer);
      }, CLOSE_MS);

      timersRef.current.push(pushTimer);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  if (phase === "idle") return null;

  const leftClass =
    phase === "opening"
      ? "door-open-left"
      : phase === "closing"
        ? "door-close-left"
        : "";
  const rightClass =
    phase === "opening"
      ? "door-open-right"
      : phase === "closing"
        ? "door-close-right"
        : "";

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[95] overflow-hidden ${
        phase === "opening" ? "pointer-events-none" : "pointer-events-auto"
      }`}
    >
      {/* Left door */}
      <div
        className={`fixed inset-y-0 left-0 w-1/2 border-r border-[var(--accent)]/60 bg-[var(--surface-ink)] ${leftClass}`}
        style={
          phase === "closed"
            ? { transform: "translate3d(0%, 0, 0)" }
            : undefined
        }
      />
      {/* Right door */}
      <div
        className={`fixed inset-y-0 right-0 w-1/2 border-l border-[var(--accent)]/60 bg-[var(--surface-ink)] ${rightClass}`}
        style={
          phase === "closed"
            ? { transform: "translate3d(0%, 0, 0)" }
            : undefined
        }
      />
    </div>
  );
}
