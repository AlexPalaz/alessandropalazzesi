"use client";

import { type RefObject, useEffect, useState } from "react";

/** The frame every demo sits in: a dark app window, in both themes. */
export function AppWindow({ title, aside, children }: { title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="app-window overflow-hidden rounded-2xl border border-rule bg-paper text-ink">
      <div className="flex min-h-12 items-center gap-4 border-b border-rule px-4">
        <span aria-hidden="true" className="size-[9px] shrink-0 rounded-full bg-cobalt" />
        <span className="min-w-0 flex-1 truncate font-mono text-xs text-muted">{title}</span>
        {aside}
      </div>
      {children}
    </div>
  );
}

/** A row of mutually exclusive choices. */
export function Choices({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (index: number) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option, index) => (
        <button
          key={option}
          type="button"
          aria-pressed={index === value}
          onClick={() => onChange(index)}
          className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm transition-colors ${
            index === value ? "border-cobalt bg-cobalt font-semibold text-paper" : "border-rule hover:border-cobalt"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export const smallButton =
  "inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border border-rule px-4 text-sm font-semibold transition-colors hover:border-cobalt hover:text-cobalt";
export const smallPrimary =
  "inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full bg-cobalt px-4 text-sm font-semibold text-paper transition-opacity hover:opacity-85";

/** A state with its sign: colour is never the only cue. */
export function State({ tone, children }: { tone: "good" | "warn" | "plain"; children: React.ReactNode }) {
  const colour = { good: "text-[#4cc38a]", warn: "text-[#f5b83d]", plain: "text-muted" }[tone];
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] whitespace-nowrap">
      <svg aria-hidden="true" viewBox="0 0 16 16" className={`size-3.5 shrink-0 ${colour}`} fill="none" stroke="currentColor" strokeWidth="2">
        {tone === "good" && <path d="M3 8.5l3.2 3.2L13 5" />}
        {tone === "warn" && <path d="M8 2.5v7M8 12v1.5" />}
        {tone === "plain" && <circle cx="8" cy="8" r="4.5" />}
      </svg>
      {children}
    </span>
  );
}

/** Whether the element is on screen, and whether it ever has been. */
export function useOnScreen(ref: RefObject<Element | null>, threshold = 0.25) {
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return { visible, seen };
}

export function money(lang: string, value: number) {
  const digits = Number.isInteger(value) ? 0 : 2;
  const text = new Intl.NumberFormat(lang, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: "always",
  }).format(value);
  return lang === "it" ? `${text}\u00a0€` : `€${text}`;
}
