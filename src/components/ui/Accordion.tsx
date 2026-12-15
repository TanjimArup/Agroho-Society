"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionEntry {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export function Accordion({ items }: { items: AccordionEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 text-left font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
            >
              <span className="text-base">{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pt-3 pr-8 text-base leading-relaxed text-[var(--text-muted)]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
