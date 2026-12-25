"use client";

import { useState } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { ArrowRight, textLink } from "./ui";

const inputs = [
  { key: "people", min: 1, max: 50, step: 1, start: 5 },
  { key: "hours", min: 1, max: 40, step: 1, start: 8 },
  { key: "cost", min: 15, max: 100, step: 1, start: 30, unit: "€" },
  { key: "weeks", min: 40, max: 52, step: 1, start: 46 },
  { key: "share", min: 10, max: 90, step: 5, start: 70, unit: "%" },
] as const;

type Values = Record<(typeof inputs)[number]["key"], number>;

/** What the manual work costs in a year, and how much of it automation could give back. */
export function Calculator({ copy, lang }: { copy: Dictionary["pages"]["calculator"]; lang: Locale }) {
  const [values, setValues] = useState<Values>(
    () => Object.fromEntries(inputs.map((input) => [input.key, input.start])) as Values,
  );

  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 0, useGrouping: "always" });
  const euro = (value: number) => (lang === "it" ? `${format.format(value)} €` : `€${format.format(value)}`);

  const hours = values.people * values.hours * values.weeks;
  const saved = (hours * values.share) / 100;

  return (
    <div className="grid gap-10 xl:grid-cols-2 xl:gap-20">
      <div className="flex flex-col gap-6">
        {inputs.map((input) => {
          const unit = "unit" in input ? input.unit : "";
          const value = values[input.key];
          const shown = unit === "€" ? euro(value) : `${value}${unit}`;
          return (
            <label key={input.key} className="flex flex-col gap-2">
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-[15px] text-body md:text-base">{copy[input.key]}</span>
                <span aria-hidden="true" className="font-display text-[22px] font-semibold tracking-[-0.02em]">
                  {shown}
                </span>
              </span>
              <input
                type="range"
                min={input.min}
                max={input.max}
                step={input.step}
                value={value}
                aria-valuetext={shown}
                onChange={(event) => setValues({ ...values, [input.key]: Number(event.target.value) })}
                className="h-6 w-full cursor-pointer accent-cobalt"
              />
            </label>
          );
        })}
      </div>
      <div className="flex flex-col items-start gap-5">
        <dl className="w-full border-t border-ink">
          {[
            { label: copy.yearly, value: euro(hours * values.cost) },
            { label: copy.saved, value: format.format(saved) },
            { label: copy.value, value: euro(saved * values.cost), main: true },
          ].map((row) => (
            <div key={row.label} className="flex flex-col gap-1 border-b border-rule py-4">
              <dt className="text-[15px] text-body">{row.label}</dt>
              <dd
                className={`font-display font-semibold tracking-[-0.03em] tabular-nums ${
                  row.main ? "text-[clamp(2.75rem,5vw,4.25rem)] leading-none text-cobalt" : "text-[28px] leading-tight"
                }`}
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-normal text-muted">{copy.note}</p>
        <a href="#contact" className={textLink}>
          {copy.cta}
          <ArrowRight />
        </a>
      </div>
    </div>
  );
}
