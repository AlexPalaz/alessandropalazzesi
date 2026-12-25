"use client";

import { useState } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { AppWindow, Choices, State, money, smallButton } from "./kit";

type Copy = Dictionary["pages"]["demos"]["platform"];

/** `status` counts through `copy.status`; the index of an order names its customer and product. */
const firstOrders = [
  { code: "V-1048", value: 6804, status: 0 },
  { code: "V-1047", value: 2268, status: 0 },
  { code: "V-1046", value: 1140, status: 1 },
  { code: "V-1045", value: 4725, status: 1 },
  { code: "V-1044", value: 1520, status: 2 },
  { code: "V-1043", value: 3402, status: 2 },
  { code: "V-1042", value: 760, status: 3 },
];
const firstStock = [
  { left: 32, min: 40, coming: false },
  { left: 118, min: 60, coming: false },
  { left: 74, min: 50, coming: false },
  { left: 21, min: 80, coming: false },
];
const weeks = [9, 12, 8, 14, 11, 16, 15, 19];
const SHIPPED = 3;
const READY = 2;

export function PlatformDemo({ copy, lang }: { copy: Copy; lang: Locale }) {
  const [view, setView] = useState(0);
  const [orders, setOrders] = useState(firstOrders);
  const [stock, setStock] = useState(firstStock);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(0);
  const [week, setWeek] = useState<number | null>(null);

  const open = orders.filter((order) => order.status < SHIPPED);
  const low = stock.filter((item) => item.left < item.min && !item.coming);
  const advance = (code: string) =>
    setOrders((all) => all.map((order) => (order.code === code ? { ...order, status: order.status + 1 } : order)));
  const reorder = (index: number) => setStock((all) => all.map((item, at) => (at === index ? { ...item, coming: true } : item)));

  const kpis = [
    { label: copy.kpi.open, value: open.length },
    { label: copy.kpi.value, value: money(lang, open.reduce((sum, order) => sum + order.value, 0)) },
    { label: copy.kpi.ship, value: orders.filter((order) => order.status === READY).length },
    { label: copy.kpi.low, value: low.length },
  ];
  const found = orders
    .map((order, index) => ({ ...order, customer: copy.customers[index], product: copy.products[index] }))
    .filter((order) => filter === 0 || order.status === filter - 1)
    .filter((order) => `${order.code} ${order.customer}`.toLowerCase().includes(query.trim().toLowerCase()));

  const max = 20;

  const stateOf = (status: number) => (
    <State tone={status >= READY ? "good" : "plain"}>{copy.status[status]}</State>
  );

  return (
    <AppWindow title={copy.window}>
      <div className="grid lg:grid-cols-[200px_minmax(0,1fr)]">
        <nav aria-label={copy.window} className="flex gap-1 border-b border-rule p-3 lg:flex-col lg:border-r lg:border-b-0">
          {copy.views.map((name, index) => (
            <button
              key={name}
              type="button"
              aria-pressed={view === index}
              onClick={() => setView(index)}
              className={`min-h-11 flex-1 cursor-pointer rounded-lg px-3 text-sm transition-colors lg:flex-none lg:text-left ${
                view === index ? "bg-tile font-semibold" : "text-muted hover:text-ink"
              }`}
            >
              {name}
            </button>
          ))}
        </nav>

        <div className="flex min-h-[620px] flex-col gap-7 p-4 md:p-7">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-b border-rule pb-6 xl:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="flex flex-col gap-1">
                <dt className="text-[13px] text-muted">{kpi.label}</dt>
                <dd className="font-display text-[26px] leading-tight font-semibold tracking-[-0.02em] md:text-[32px]">{kpi.value}</dd>
              </div>
            ))}
          </dl>

          {view === 0 && (
            <div className="grid flex-1 gap-8 xl:grid-cols-[1.4fr_1fr]">
              <figure className="flex flex-col">
                <figcaption className="flex min-h-6 items-baseline justify-between gap-4 text-sm font-semibold">
                  {copy.chart}
                  <span aria-live="polite" className="font-normal text-muted">
                    {week !== null && `${copy.week} ${week + 1}: ${weeks[week]} ${copy.orders}`}
                  </span>
                </figcaption>
                <ol className="mt-4 flex h-[240px] items-stretch border-b border-rule" onPointerLeave={() => setWeek(null)}>
                  {weeks.map((value, index) => (
                    <li
                      key={index}
                      tabIndex={0}
                      aria-label={`${copy.week} ${index + 1}: ${value} ${copy.orders}`}
                      onPointerEnter={() => setWeek(index)}
                      onFocus={() => setWeek(index)}
                      onBlur={() => setWeek(null)}
                      className="flex flex-1 flex-col items-center justify-end"
                    >
                      {index === weeks.length - 1 && <span className="mb-1.5 text-[13px] font-semibold">{value}</span>}
                      <span
                        className={`w-6 max-w-[70%] rounded-t bg-cobalt transition-opacity ${week !== null && week !== index ? "opacity-45" : ""}`}
                        style={{ height: `${(value / max) * 90}%` }}
                      />
                    </li>
                  ))}
                </ol>
                <div aria-hidden="true" className="flex pt-2 text-xs text-muted">
                  {weeks.map((_, index) => (
                    <span key={index} className="flex-1 text-center">
                      {index + 1}
                    </span>
                  ))}
                </div>
              </figure>
              <div>
                <p className="text-sm font-semibold">{copy.attention}</p>
                <ul className="mt-3 border-t border-rule">
                  {stock.map(
                    (item, index) =>
                      item.left < item.min &&
                      !item.coming && (
                        <li key={copy.materials[index]} className="flex min-h-14 items-center justify-between gap-3 border-b border-rule py-2 text-sm">
                          <State tone="warn">
                            {copy.materials[index]}: {item.left}
                          </State>
                          <button type="button" onClick={() => reorder(index)} className={smallButton}>
                            {copy.reorder}
                          </button>
                        </li>
                      ),
                  )}
                  {orders.map(
                    (order, index) =>
                      order.status === READY && (
                        <li key={order.code} className="flex min-h-14 items-center justify-between gap-3 border-b border-rule py-2 text-sm">
                          <State tone="good">{copy.customers[index]}</State>
                          <button type="button" onClick={() => advance(order.code)} className={smallButton}>
                            {copy.advance[READY]}
                          </button>
                        </li>
                      ),
                  )}
                </ul>
                {low.length === 0 && !orders.some((order) => order.status === READY) && <p className="py-4 text-sm text-muted">{copy.calm}</p>}
              </div>
            </div>
          )}

          {view === 1 && (
            <div className="flex flex-col gap-4">
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.search}
                aria-label={copy.search}
                className="h-11 w-full rounded-lg border border-rule bg-tile px-4 text-base placeholder:text-muted sm:text-sm"
              />
              <Choices label={copy.columns.status} options={[copy.all, ...copy.status]} value={filter} onChange={setFilter} />
              <ul className="border-t border-rule">
                {found.map((order) => (
                  <li
                    key={order.code}
                    className="grid min-h-16 grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 border-b border-rule py-3 text-sm md:grid-cols-[minmax(0,1.6fr)_90px_130px_170px]"
                  >
                    <span>
                      <span className="font-semibold">{order.customer}</span>
                      <span className="block text-[13px] text-muted">
                        {order.code} · {order.product}
                      </span>
                    </span>
                    <span className="text-right tabular-nums">{money(lang, order.value)}</span>
                    {stateOf(order.status)}
                    <span className="text-right">
                      {order.status < SHIPPED && (
                        <button type="button" onClick={() => advance(order.code)} className={smallButton}>
                          {copy.advance[order.status]}
                        </button>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              {found.length === 0 && <p className="text-sm text-muted">{copy.none}</p>}
            </div>
          )}

          {view === 2 && (
            <ul className="border-t border-rule">
              {stock.map((item, index) => {
                const short = item.left < item.min;
                return (
                  <li key={copy.materials[index]} className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-b border-rule py-4 text-sm md:grid-cols-[1fr_1.4fr_110px_110px]">
                    <span>
                      <span className="font-semibold">{copy.materials[index]}</span>
                      <span className="block text-[13px] text-muted">
                        {item.left} · {copy.minimum} {item.min}
                      </span>
                    </span>
                    <span aria-hidden="true" className="relative order-last col-span-2 h-2 rounded-full bg-tile md:order-none md:col-span-1">
                      <span className="absolute inset-y-0 left-0 rounded-full bg-cobalt" style={{ width: `${(item.left / 130) * 100}%` }} />
                      <span className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${(item.min / 130) * 100}%` }} />
                    </span>
                    <State tone={item.coming ? "plain" : short ? "warn" : "good"}>{item.coming ? copy.coming : short ? copy.low : copy.ok}</State>
                    <span className="min-h-10 text-right">
                      {short && !item.coming && (
                        <button type="button" onClick={() => reorder(index)} className={smallButton}>
                          {copy.reorder}
                        </button>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </AppWindow>
  );
}
