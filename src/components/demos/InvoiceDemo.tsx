"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { AppWindow, Choices, State, money, smallButton, smallPrimary, useOnScreen } from "./kit";

type Copy = Dictionary["pages"]["demos"]["invoice"];

/** `problem` is the check that fails, if any; `yesHolds` says whether the first answer puts the invoice on hold. */
const invoices = [
  { supplier: "Vetreria Soffio", number: "214", due: "31/03/2027", net: 1200, order: 1200, problem: -1, yesHolds: false },
  { supplier: "Metalli Ravel", number: "87", due: "15/04/2027", net: 2640, order: 2400, problem: 1, yesHolds: true },
  { supplier: "Imballi Nuvola", number: "1032", due: "30/04/2027", net: 380, order: 380, problem: 2, yesHolds: false },
];
const FIELDS = ["supplier", "number", "due", "net", "total"] as const;
const STEPS = FIELDS.length + 3;

export function InvoiceDemo({ copy, lang }: { copy: Copy; lang: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const { visible } = useOnScreen(root);
  const [chosen, setChosen] = useState(0);
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  /** What the ERP holds: for each invoice, true when it is on hold. */
  const [ledger, setLedger] = useState<Record<number, boolean>>({});

  const invoice = invoices[chosen];
  const total = invoice.net * 1.22;
  const values = {
    supplier: invoice.supplier,
    number: invoice.number,
    due: invoice.due,
    net: money(lang, invoice.net),
    total: money(lang, total),
  };
  const read = step >= STEPS;
  const asks = read && invoice.problem >= 0 && !answer;

  const start = (index: number) => {
    setChosen(index);
    setStep(0);
    setAnswer(null);
    setLedger((all) => Object.fromEntries(Object.entries(all).filter(([key]) => Number(key) !== index)));
  };

  useEffect(() => {
    if (!visible || step >= STEPS) return;
    const timer = window.setTimeout(
      () => {
        setStep(step + 1);
        if (step + 1 === STEPS && invoice.problem < 0) setLedger((all) => ({ ...all, [chosen]: false }));
      },
      step < FIELDS.length ? 520 : 700,
    );
    return () => window.clearTimeout(timer);
  }, [visible, step, chosen, invoice]);

  const reply = (value: "yes" | "no") => {
    setAnswer(value);
    setLedger((all) => ({ ...all, [chosen]: value === "yes" ? invoice.yesHolds : !invoice.yesHolds }));
  };

  /** Marks a value on the paper while, and after, it is read. */
  const mark = (field: (typeof FIELDS)[number]) => {
    const at = FIELDS.indexOf(field);
    return `rounded-sm px-1 -mx-1 transition-colors duration-300 ${step === at ? "bg-[#2440d8] text-white" : step > at ? "bg-[#2440d8]/15" : ""}`;
  };

  return (
    <div ref={root}>
      <AppWindow title={copy.window}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule p-4">
          <Choices label={copy.invoice} options={copy.names} value={chosen} onChange={start} />
          <button type="button" onClick={() => start(chosen)} className={smallButton}>
            {copy.again}
          </button>
        </div>
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center justify-center border-b border-rule bg-tile p-5 md:p-10 lg:border-r lg:border-b-0">
            <div className="relative w-full max-w-[420px] overflow-hidden bg-[#f4f4f2] p-6 text-[#141416] md:p-8">
              {step < FIELDS.length && visible && <span aria-hidden="true" className="scan absolute inset-x-0 top-0 h-16 motion-reduce:hidden" />}
              <div className="flex items-start justify-between gap-4">
                <p className="font-display text-xl font-semibold tracking-[-0.02em]">
                  <span className={mark("supplier")}>{invoice.supplier}</span>
                </p>
                <p className="text-right text-sm">
                  {copy.invoice}
                  <br />
                  <span className={mark("number")}>n. {invoice.number}</span>
                </p>
              </div>
              <p className="mt-6 text-sm text-[#5c5c64]">Velmora</p>
              <p className="text-sm">
                {copy.fields.due}: <span className={mark("due")}>{invoice.due}</span>
              </p>
              <dl className="mt-8 border-t border-[#141416] text-sm">
                {[
                  { name: copy.goods[chosen], value: money(lang, invoice.net) },
                  { name: copy.fields.net, value: values.net, field: "net" as const },
                  { name: copy.vat, value: money(lang, invoice.net * 0.22) },
                  { name: copy.fields.total, value: values.total, field: "total" as const },
                ].map((row) => (
                  <div key={row.name} className="flex justify-between gap-4 border-b border-[#141416]/20 py-2.5 last:text-lg last:font-semibold">
                    <dt>{row.name}</dt>
                    <dd className="tabular-nums">
                      <span className={row.field ? mark(row.field) : ""}>{row.value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-col gap-6 p-5 md:p-7">
            <div>
              <p className="mb-2 font-mono text-xs text-muted">{step < FIELDS.length ? copy.working : copy.read}</p>
              <dl className="text-sm">
                {FIELDS.map((field, index) => (
                  <div key={field} className="flex min-h-9 items-center justify-between gap-4 border-b border-rule">
                    <dt className="text-muted">{copy.fields[field]}</dt>
                    <dd className={`font-medium tabular-nums ${step > index ? "demo-in" : "opacity-0"}`}>{values[field]}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="mb-2 font-mono text-xs text-muted">{copy.checks}</p>
              <ul className="flex flex-col gap-2">
                {copy.check.map((name, index) => {
                  const ready = step > FIELDS.length + index;
                  return (
                    <li key={name} className={ready ? "" : "opacity-50"}>
                      <State tone={!ready ? "plain" : invoice.problem === index ? "warn" : "good"}>
                        <span className="whitespace-normal">
                          {name}
                          {ready && index === 1 && ` (${copy.order}: ${money(lang, invoice.order)})`}
                        </span>
                      </State>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div aria-live="polite" className="min-h-[104px]">
              {asks && (
                <div className="demo-in rounded-xl border border-[#f5b83d] p-4">
                  <p className="text-sm leading-normal">{copy.asks[chosen]}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={() => reply("yes")} className={smallPrimary}>
                      {copy.yes[chosen]}
                    </button>
                    <button type="button" onClick={() => reply("no")} className={smallButton}>
                      {copy.no[chosen]}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="border-t border-rule p-5 md:px-7">
          <p className="mb-2 font-mono text-xs text-muted">{copy.ledger}</p>
          <ul className="min-h-[132px] text-sm">
            {Object.keys(ledger).length === 0 && <li className="py-3 text-muted">{copy.empty}</li>}
            {invoices.map(
              (item, index) =>
                index in ledger && (
                  <li key={item.number} className="demo-in grid min-h-11 grid-cols-[1fr_auto] items-center gap-x-5 border-b border-rule py-2 sm:grid-cols-[1.5fr_1fr_1fr_auto]">
                    <span className="font-medium">{item.supplier}</span>
                    <span className="hidden text-muted sm:block">n. {item.number}</span>
                    <span className="text-right tabular-nums sm:text-left">{money(lang, item.net * 1.22)}</span>
                    <State tone={ledger[index] ? "warn" : "good"}>{ledger[index] ? copy.held : copy.recorded}</State>
                  </li>
                ),
            )}
          </ul>
        </div>
      </AppWindow>
    </div>
  );
}
