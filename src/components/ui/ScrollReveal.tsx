"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

interface ScrollImageRevealProps {
  src: string;
  alt: string;
  /** Container classes (typically aspect ratio + background). */
  className?: string;
  /** Classes applied directly to the inner <img>. */
  imgClassName?: string;
  /** Starting tilt angle in degrees (straightens to 0deg as you scroll). */
  tilt?: number;
  /** Starting inset percentages [vertical%, horizontal%] for the small window. */
  windowInset?: [number, number];
  /** Starting border radius in px for the clipped window. */
  windowRadius?: number;
  /** Subtle vertical parallax shift in percentage points (applied as -n% to +n%). */
  parallaxRange?: number;
  /** Scale applied to the parallax layer so edges never expose empty space. */
  parallaxScale?: number;
  /** Optional overlays rendered inside the straightening clipped frame. */
  children?: React.ReactNode;
}

/**
 * Scroll Image Reveal:
 * Tracks the element in the viewport with useRef + useScroll, then maps scroll
 * progress via useTransform to open a small tilted window into the full frame
 * while applying a subtle vertical parallax drift on the image itself.
 */
export function ScrollImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "h-full w-full object-cover",
  tilt = -3.5,
  windowInset = [15, 11],
  windowRadius = 10,
  parallaxRange = 6,
  parallaxScale = 1.16,
  children,
}: ScrollImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: revealProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start 52%"],
  });

  const { scrollYProgress: parallaxProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const [insetY, insetX] = windowInset;

  const clipPath = useTransform(
    revealProgress,
    [0, 1],
    [
      `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${windowRadius}px)`,
      "inset(0% 0% 0% 0% round 0px)",
    ]
  );
  const rotate = useTransform(revealProgress, [0, 1], [tilt, 0]);
  const frameScale = useTransform(revealProgress, [0, 1], [0.94, 1]);
  const imageY = useTransform(
    parallaxProgress,
    [0, 1],
    [`-${parallaxRange}%`, `${parallaxRange}%`]
  );

  if (prefersReducedMotion) {
    return (
      <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
        <img src={src} alt={alt} className={imgClassName} />
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <motion.div
        style={{ clipPath, rotate, scale: frameScale }}
        className={`relative w-full overflow-hidden will-change-[clip-path,transform] ${className}`}
      >
        <motion.div
          style={{ y: imageY, scale: parallaxScale }}
          className="h-full w-full will-change-transform"
        >
          <img src={src} alt={alt} className={imgClassName} />
        </motion.div>
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical drift in pixels while opening (calm default <= 16px). */
  yOffset?: number;
  /** Subtle starting tilt in degrees (straightens to 0deg). */
  tilt?: number;
  /** Starting bottom clip percentage (0 disables clip reveal). */
  clipBottom?: number;
  /** Custom viewport offsets for useScroll. */
  offset?: ["start end" | "start 96%" | "start 92%", "start 55%" | "start 62%" | "start 70%"];
}

/**
 * Scroll Reveal for text blocks and containers:
 * Uses GPU-friendly transforms (opacity + short translateY) tied to scroll progress.
 */
export function ScrollReveal({
  children,
  className = "",
  yOffset = 16,
  tilt = 0,
  clipBottom = 0,
  offset = ["start 96%", "start 62%"],
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const y = useTransform(scrollYProgress, [0, 1], [yOffset, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [0.22, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [tilt, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.985, 1]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    [`inset(0% 0% ${clipBottom}% 0%)`, "inset(0% 0% 0% 0%)"]
  );

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{
          y,
          opacity,
          rotate: tilt !== 0 ? rotate : undefined,
          scale,
          clipPath: clipBottom > 0 ? clipPath : undefined,
        }}
        className="will-change-[transform,opacity]"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Short vertical entrance in pixels (default 14px, GPU-only). */
  y?: number;
  /** Optional stagger delay in seconds. */
  delay?: number;
}

/**
 * One-shot JAAGO-style editorial entrance using `whileInView` with
 * `viewport={{ once: true, amount: "some" }}` so elements never stay stuck hidden.
 */
export function EditorialReveal({
  children,
  className = "",
  y = 14,
  delay = 0,
}: EditorialRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`will-change-[transform,opacity] ${className}`}
    >
      {children}
    </motion.div>
  );
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
const BN_TO_EN: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

function toEnglishDigits(input: string): string {
  return input.replace(/[০-৯]/g, (d) => BN_TO_EN[d] ?? d);
}

function toBanglaDigits(input: string): string {
  return input.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

function formatWithGrouping(value: number, useIndianGrouping: boolean): string {
  return value.toLocaleString(useIndianGrouping ? "en-IN" : "en-US");
}

interface CountUpStatProps {
  /** Formatted display value, e.g. "500,000+" or "৫,০০,০০০+" */
  value: string;
  isBn?: boolean;
  /** Animation duration in ms */
  duration?: number;
}

/**
 * One-shot count-up stat driven by IntersectionObserver + requestAnimationFrame.
 * Automatically parses English or Bangla digits, preserves grouping style & suffix,
 * and honors `prefers-reduced-motion`.
 */
export function CountUpStat({
  value,
  isBn = false,
  duration = 1250,
}: CountUpStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    setDisplay(value);
    hasAnimatedRef.current = false;
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion || hasAnimatedRef.current) return;

    const match = value.match(/^([^\d০-৯]*)([\d০-৯,]+)(.*)$/);
    if (!match) return;

    const [, prefix, rawNum, suffix] = match;
    const numericStr = toEnglishDigits(rawNum).replace(/,/g, "");
    const target = Number.parseInt(numericStr, 10);
    if (!Number.isFinite(target) || target <= 0) return;

    // Detect South Asian (lakh/crore) grouping e.g. ৫,০০,০০০
    const useIndianGrouping = /,\d{2},\d{3}/.test(toEnglishDigits(rawNum));

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || hasAnimatedRef.current) {
          return;
        }
        hasAnimatedRef.current = true;
        observer.disconnect();

        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Calm easeOutExpo curve
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          const current = Math.round(eased * target);
          const formattedEn = formatWithGrouping(current, useIndianGrouping);
          const formatted = isBn ? toBanglaDigits(formattedEn) : formattedEn;
          setDisplay(`${prefix}${formatted}${suffix}`);

          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };

        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, isBn, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

interface TypingHeadlineProps {
  /** Primary text segment revealed first. */
  text: string;
  /** Optional accented word/phrase revealed immediately after `text`. */
  accentText?: string;
  /** Optional trailing text revealed after `accentText`. */
  suffixText?: string;
  /** Stagger interval in milliseconds (converted smoothly for letter/word reveal). */
  speed?: number;
  className?: string;
}

const BENGALI_REGEX = /[\u0980-\u09FF]/;

function splitUnits(value: string, isBangla: boolean): string[] {
  if (!value) return [];
  // For Bangla, animate word-by-word so conjuncts and matras stay intact.
  if (isBangla) {
    return value.match(/\S+|\s+/g) ?? [value];
  }
  return Array.from(value);
}

/**
 * Scroll-triggered editorial headline reveal.
 * Smoothly reveals letters (English) or words (Bangla) via GPU-composited
 * opacity + vertical drift — no blinking cursor and zero layout shift.
 */
export function TypingHeadline({
  text,
  accentText = "",
  suffixText = "",
  speed = 24,
  className = "",
}: TypingHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const isBangla = BENGALI_REGEX.test(`${text}${accentText}${suffixText}`);

  if (prefersReducedMotion) {
    return (
      <span className={`inline-block ${className}`}>
        {text}
        {accentText && <span className="text-[var(--accent)]">{accentText}</span>}
        {suffixText}
      </span>
    );
  }

  const segments: Array<{ value: string; accent: boolean }> = [
    { value: text, accent: false },
    { value: accentText, accent: true },
    { value: suffixText, accent: false },
  ].filter((seg) => seg.value.length > 0);

  const stepSec = Math.min(isBangla ? 0.065 : speed / 1000, isBangla ? 0.09 : 0.032);
  let unitIndex = 0;

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className={`inline-block ${className}`}
    >
      {segments.map((seg, segIdx) => {
        // Keep words grouped together so lines never break mid-word
        const tokens = seg.value.match(/\S+|\s+/g) ?? [];
        return (
          <span
            key={segIdx}
            className={seg.accent ? "text-[var(--accent)]" : undefined}
          >
            {tokens.map((token, tokIdx) => {
              if (/^\s+$/.test(token)) {
                return (
                  <span key={`${segIdx}-${tokIdx}`} className="whitespace-pre">
                    {token}
                  </span>
                );
              }
              const pieces = splitUnits(token, isBangla);
              return (
                <span
                  key={`${segIdx}-${tokIdx}`}
                  className="inline-block whitespace-nowrap"
                >
                  {pieces.map((piece, pIdx) => {
                    const delay = unitIndex * stepSec;
                    unitIndex += 1;
                    return (
                      <motion.span
                        key={`${segIdx}-${tokIdx}-${pIdx}`}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: isBangla ? 0.48 : 0.38,
                              delay,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          },
                        }}
                        className="inline-block will-change-[transform,opacity]"
                      >
                        {piece}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        );
      })}
    </motion.span>
  );
}
