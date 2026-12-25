"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n";
import { AppWindow, Choices, State, smallButton, smallPrimary, useOnScreen } from "./kit";

type Copy = Dictionary["pages"]["demos"]["agents"];
type NodeId = keyof Copy["nodes"];
type Kind = "trigger" | "agent" | "you" | "tool";
type Point = { x: number; y: number };

/**
 * The board, in percent of its size. Work flows from left to right; on narrow
 * boards the two axes swap and it flows from top to bottom.
 * `agent` points at the matching card in the page's catalogue.
 */
const nodes: Record<NodeId, Point & { kind: Kind; agent?: number; hue?: string }> = {
  email: { x: 8, y: 34, kind: "trigger" },
  chat: { x: 8, y: 66, kind: "trigger" },
  rec: { x: 28, y: 50, kind: "agent", agent: 0, hue: "#8ea2ff" },
  docs: { x: 50, y: 13, kind: "agent", agent: 3, hue: "#f5b83d" },
  sales: { x: 50, y: 37, kind: "agent", agent: 1, hue: "#ff8a65" },
  know: { x: 50, y: 61, kind: "agent", agent: 4, hue: "#b794f6" },
  care: { x: 50, y: 85, kind: "agent", agent: 2, hue: "#4fd1c5" },
  you: { x: 72, y: 31, kind: "you" },
  ops: { x: 72, y: 67, kind: "agent", agent: 5, hue: "#7ddc8a" },
  crm: { x: 92, y: 13, kind: "tool" },
  erp: { x: 92, y: 37, kind: "tool" },
  cal: { x: 92, y: 61, kind: "tool" },
  mail: { x: 92, y: 85, kind: "tool" },
};
const ids = Object.keys(nodes) as NodeId[];

const edges: [NodeId, NodeId][] = [
  ["email", "rec"],
  ["chat", "rec"],
  ["rec", "docs"],
  ["rec", "sales"],
  ["rec", "care"],
  ["sales", "know"],
  ["care", "know"],
  ["docs", "ops"],
  ["sales", "you"],
  ["care", "you"],
  ["ops", "you"],
  ["ops", "crm"],
  ["ops", "erp"],
  ["ops", "cal"],
  ["ops", "mail"],
];

/** A handover: who passes the work, who gets it, and who writes in the chat. */
type Move = { from: NodeId; to: NodeId; by: NodeId };
const move = (from: NodeId, to: NodeId, by: NodeId = to): Move => ({ from, to, by });

/** One entry per scenario in the copy: `before` pairs with `said`, `after` with `yesSaid` and `noSaid`. */
const flows: { before: Move[]; asker: NodeId; after: Move[] }[] = [
  {
    before: [move("chat", "rec"), move("rec", "sales"), move("sales", "know"), move("know", "sales")],
    asker: "sales",
    after: [move("you", "ops"), move("ops", "crm", "ops"), move("ops", "cal", "ops"), move("ops", "mail", "ops")],
  },
  {
    before: [move("email", "rec"), move("rec", "care"), move("care", "know"), move("know", "care")],
    asker: "care",
    after: [move("you", "ops"), move("ops", "erp", "ops"), move("ops", "mail", "ops")],
  },
  {
    before: [move("email", "rec"), move("rec", "docs"), move("docs", "ops")],
    asker: "ops",
    after: [move("you", "ops"), move("ops", "erp", "ops"), move("ops", "mail", "ops")],
  },
];

/** How long each handover stays on stage, in milliseconds: enough to read its message. */
const PACE = 2300;

/** Each agent is an abstract shape made of dots, like the site's 3D stage. */
function Glyph({ id, className }: { id: NodeId; className: string }) {
  const { kind, hue } = nodes[id];
  if (kind === "agent") {
    const inside: Partial<Record<NodeId, (x: number, y: number) => boolean>> = {
      rec: (x, y) => Math.hypot(x, y) < 3.6,
      docs: (x, y) => Math.abs(x) < 2.6 && Math.abs(y) < 3.6,
      sales: (x, y) => y > -3.4 && Math.abs(x) < (y + 4) * 0.52,
      know: (x, y) => Math.abs(x) + Math.abs(y) < 3.5,
      care: (x, y) => (Math.abs(x) < 1.6 || Math.abs(y) < 1.6) && Math.hypot(x, y) < 3.9,
      ops: (x, y) => Math.hypot(x, y) < 3.8 && Math.hypot(x, y) > 1.6,
    };
    const dots = [];
    for (let x = -3; x <= 3; x++)
      for (let y = -3; y <= 3; y++)
        if (inside[id]?.(x, y)) dots.push(<circle key={`${x},${y}`} cx={x} cy={y} r={0.3 + 0.022 * (3 - x + 3 - y)} />);
    return (
      <svg aria-hidden="true" viewBox="-4 -4 8 8" className={className} fill={hue}>
        {dots}
      </svg>
    );
  }
  const paths: Partial<Record<NodeId, string>> = {
    email: "M2.5 4.5h15v11h-15zM3 5l7 6 7-6",
    mail: "M17.5 3L2.5 9l6 2.5L11 17.5zM8.5 11.5L17.5 3",
    chat: "M3 4h14v9.5H9L5 17v-3.5H3z",
    you: "M10 10a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM3.5 17c.6-3.4 3.2-5 6.5-5s5.9 1.6 6.5 5",
    crm: "M7 9.5a2.7 2.7 0 1 0 0-5.4 2.7 2.7 0 0 0 0 5.4zM2 16c.4-2.9 2.3-4.3 5-4.3s4.6 1.4 5 4.3M13 5h5M13 8.5h5M14.5 12h3.5",
    erp: "M3 3.5h14v13H3zM3 8h14M8 8v8.5",
    cal: "M3 4.5h14v12H3zM3 8.5h14M7 2.5v4M13 2.5v4",
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d={paths[id]} />
    </svg>
  );
}

export function AgentsDemo({ copy, catalog }: { copy: Copy; catalog: Dictionary["pages"]["catalog"]["items"] }) {
  const root = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: NodeId; x: number; y: number; moved: boolean } | null>(null);
  const { visible } = useOnScreen(root, 0.2);

  const [scenario, setScenario] = useState(0);
  const [shown, setShown] = useState(0);
  const [choice, setChoice] = useState<"yes" | "no" | null>(null);
  const [selected, setSelected] = useState<NodeId | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [moved, setMoved] = useState<Partial<Record<NodeId, Point>>>({});

  const text = copy.scenarios[scenario];
  const flow = flows[scenario];
  const outcome = choice === "yes" ? text.yesSaid : text.noSaid;
  const moves = choice ? [...flow.before, ...flow.after] : flow.before;
  const lines = choice ? [...text.said, ...outcome] : text.said;
  const waiting = !choice && shown === moves.length;
  const done = choice !== null && shown === moves.length;

  const restart = (next = scenario) => {
    setScenario(next);
    setShown(0);
    setChoice(null);
  };

  // The run goes on only while the demo is on screen.
  useEffect(() => {
    if (!visible || waiting || done) return;
    const timer = window.setTimeout(() => setShown((n) => n + 1), shown === 0 || shown === flow.before.length ? 700 : PACE);
    return () => window.clearTimeout(timer);
  }, [visible, waiting, done, shown, flow]);

  useEffect(() => {
    const box = log.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [shown, choice, scenario]);

  useLayoutEffect(() => {
    const element = board.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setSize({ w: element.clientWidth, h: element.clientHeight }));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const tall = size.w < 620;
  const place = (id: NodeId): Point => {
    const p = moved[id] ?? (tall ? { x: nodes[id].y, y: nodes[id].x } : nodes[id]);
    return { x: (p.x / 100) * size.w, y: (p.y / 100) * size.h };
  };

  /** A curve that leaves and lands along the direction of the flow. */
  const curve = (from: NodeId, to: NodeId) => {
    const a = place(from);
    const b = place(to);
    const across = Math.abs(b.x - a.x) > Math.abs(b.y - a.y) * 0.35;
    const flat = tall ? !(Math.abs(b.y - a.y) > Math.abs(b.x - a.x) * 0.35) : across;
    if (flat) {
      const mid = (a.x + b.x) / 2;
      return `M${a.x} ${a.y}C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`;
    }
    const mid = (a.y + b.y) / 2;
    return `M${a.x} ${a.y}C${a.x} ${mid} ${b.x} ${mid} ${b.x} ${b.y}`;
  };

  const current = shown > 0 && !done && !waiting ? moves[shown - 1] : null;
  const live = waiting ? { from: flow.asker, to: "you" as NodeId } : current;
  const touched = new Set<NodeId>(moves.slice(0, shown).flatMap((m) => [m.from, m.to]));
  const used = (a: NodeId, b: NodeId) =>
    moves.slice(0, shown).some((m) => (m.from === a && m.to === b) || (m.from === b && m.to === a)) ||
    ((waiting || choice !== null) && ((a === flow.asker && b === "you") || (b === flow.asker && a === "you")));

  const onDown = (event: React.PointerEvent, id: NodeId) => {
    // On touch screens a finger scrolls the page; nodes are dragged with a mouse or a pen.
    if (event.pointerType === "touch" || event.button !== 0) return;
    drag.current = { id, x: event.clientX, y: event.clientY, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onMove = (event: React.PointerEvent) => {
    const d = drag.current;
    const box = board.current?.getBoundingClientRect();
    if (!d || !box) return;
    if (!d.moved && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 5) return;
    d.moved = true;
    const clamp = (value: number) => Math.min(94, Math.max(6, value));
    const point = { x: clamp(((event.clientX - box.left) / box.width) * 100), y: clamp(((event.clientY - box.top) / box.height) * 100) };
    setMoved((all) => ({ ...all, [d.id]: point }));
  };
  const onClick = (id: NodeId) => {
    const dragged = drag.current?.moved;
    drag.current = null;
    if (!dragged && nodes[id].agent !== undefined) setSelected(selected === id ? null : id);
  };

  const card = selected && nodes[selected].agent !== undefined ? catalog[nodes[selected].agent] : null;
  const next = !done && !waiting ? moves[shown] : null;

  return (
    <div ref={root}>
      <AppWindow
        title={copy.window}
        aside={
          <span aria-live="polite">
            <State tone={done ? "good" : waiting ? "warn" : "plain"}>
              {done ? copy.status.done : waiting ? copy.status.waiting : copy.status.running}
            </State>
          </span>
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule p-4">
          <Choices label={copy.window} options={copy.scenarios.map((s) => s.name)} value={scenario} onChange={restart} />
          <button type="button" onClick={() => restart()} className={smallButton}>
            {copy.restart}
          </button>
        </div>

        <div className="grid xl:grid-cols-[minmax(0,1fr)_360px]">
          <div
            ref={board}
            className="agents-board relative h-[620px] overflow-hidden border-b border-rule xl:h-[640px] xl:border-r xl:border-b-0"
          >
            {size.w > 0 && (
              <>
                <svg aria-hidden="true" className="absolute inset-0 size-full" fill="none">
                  {edges.map(([a, b]) => (
                    <path
                      key={`${a}-${b}`}
                      d={curve(a, b)}
                      stroke={used(a, b) ? "var(--cobalt)" : "var(--rule)"}
                      strokeWidth={used(a, b) ? 2 : 1.5}
                      className="transition-[stroke] duration-500"
                    />
                  ))}
                  {live && (
                    <g key={`${scenario}-${shown}-${waiting}`} className="motion-reduce:hidden">
                      <path d={curve(live.from, live.to)} stroke="var(--ink)" strokeWidth="2" className="agents-dash" />
                      {[0, 0.12, 0.24].map((delay, index) => (
                        <circle key={delay} r={5 - index * 1.3} fill="var(--ink)" opacity="0">
                          <set attributeName="opacity" to={1 - index * 0.3} begin={`${delay}s`} />
                          <animateMotion path={curve(live.from, live.to)} dur="1.15s" begin={`${delay}s`} repeatCount="indefinite" />
                        </circle>
                      ))}
                    </g>
                  )}
                </svg>
                {ids.map((id) => {
                  const p = place(id);
                  const { kind, hue } = nodes[id];
                  const active = waiting ? id === "you" : current?.to === id;
                  const lit = active || touched.has(id) || (id === "you" && choice !== null);
                  const Tag = kind === "agent" ? "button" : "div";
                  return (
                    <Tag
                      key={id}
                      {...(kind === "agent" ? { type: "button" as const, "aria-pressed": selected === id } : {})}
                      onPointerDown={(event: React.PointerEvent) => onDown(event, id)}
                      onPointerMove={onMove}
                      onPointerCancel={() => (drag.current = null)}
                      onClick={() => onClick(id)}
                      style={{ left: p.x, top: p.y, "--hue": hue ?? "var(--cobalt)" } as React.CSSProperties}
                      className={`absolute flex w-[84px] -translate-x-1/2 -translate-y-[26px] cursor-grab flex-col items-center gap-1.5 text-center select-none active:cursor-grabbing sm:w-[112px] sm:-translate-y-8 ${
                        active ? "z-10" : ""
                      }`}
                    >
                      <span
                        className={`relative flex size-[52px] items-center justify-center border bg-tile transition-[border-color,box-shadow] duration-300 sm:size-16 ${
                          kind === "agent" ? "rounded-2xl" : kind === "you" ? "rounded-full" : "rounded-lg"
                        } ${active ? "agents-live border-(--hue)" : lit ? "border-cobalt" : selected === id ? "border-ink" : "border-rule"}`}
                      >
                        <Glyph id={id} className={kind === "agent" ? "size-9 sm:size-11" : "size-5 sm:size-6"} />
                        {lit && !active && (
                          <svg aria-hidden="true" viewBox="0 0 16 16" className="absolute -top-1.5 -right-1.5 size-4 rounded-full bg-cobalt text-paper" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M4.5 8.3l2.3 2.3 4.7-4.9" />
                          </svg>
                        )}
                      </span>
                      <span className="rounded bg-paper px-1 text-[11px] leading-tight font-medium sm:text-[13px]">{copy.nodes[id]}</span>
                    </Tag>
                  );
                })}
                <span className="pointer-events-none absolute bottom-3 left-4 hidden font-mono text-xs text-muted xl:block">{copy.drag}</span>
              </>
            )}
            {card && selected && (
              <div className="absolute inset-x-3 bottom-3 z-20 rounded-xl border border-ink bg-paper p-4 sm:right-auto sm:w-[340px]">
                <div className="flex items-center gap-3">
                  <Glyph id={selected} className="size-8 shrink-0" />
                  <p className="flex-1 font-display text-lg font-semibold tracking-[-0.02em]">{card.name}</p>
                  <button type="button" onClick={() => setSelected(null)} aria-label={copy.close} className="flex size-9 cursor-pointer items-center justify-center hover:text-cobalt">
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" stroke="currentColor" strokeWidth="1.5">
                      <path d="M3 3l10 10M13 3L3 13" />
                    </svg>
                  </button>
                </div>
                <p className="mt-2 text-sm leading-normal text-body">{card.desc}</p>
                <dl className="mt-3 grid grid-cols-2 gap-4 text-[13px] leading-snug">
                  <div>
                    <dt className="text-muted">{copy.tools}</dt>
                    <dd>{card.tools}</dd>
                  </div>
                  <div>
                    <dt className="text-muted">{copy.approval}</dt>
                    <dd>{card.approval}</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          <div className="flex h-[480px] flex-col xl:h-[640px]">
            <p className="border-b border-rule px-4 py-3 font-mono text-xs text-muted">{copy.chat}</p>
            <div ref={log} role="log" aria-label={copy.chat} data-lenis-prevent className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin]">
              {lines.slice(0, shown).map((line, index) => {
                const { by } = moves[index];
                return (
                  <div key={`${scenario}-${index}`} className="contents">
                    {index === flow.before.length && <Reply who={copy.you}>{choice === "yes" ? text.yes : text.no}</Reply>}
                    <Message id={by} name={copy.nodes[by]}>
                      {line}
                    </Message>
                  </div>
                );
              })}
              {choice && shown === flow.before.length && <Reply who={copy.you}>{choice === "yes" ? text.yes : text.no}</Reply>}
              {waiting && (
                <Message id={flow.asker} name={copy.nodes[flow.asker]} strong>
                  {text.ask}
                  <span className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={() => setChoice("yes")} className={smallPrimary}>
                      {text.yes}
                    </button>
                    <button type="button" onClick={() => setChoice("no")} className={smallButton}>
                      {text.no}
                    </button>
                  </span>
                </Message>
              )}
              {next && visible && (
                <div aria-hidden="true" className="flex items-center gap-3">
                  <Glyph id={next.by} className="size-8 shrink-0" />
                  <span className="flex gap-1.5">
                    {[0, 1, 2].map((dot) => (
                      <span key={dot} className="size-1.5 animate-pulse rounded-full bg-muted" style={{ animationDelay: `${dot * 180}ms` }} />
                    ))}
                  </span>
                </div>
              )}
              {done && (
                <ul className="flex flex-col gap-2 rounded-xl border border-cobalt p-4">
                  {text.result.map((item) => (
                    <li key={item}>
                      <State tone="good">{item}</State>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </AppWindow>
    </div>
  );
}

function Message({ id, name, strong, children }: { id: NodeId; name: string; strong?: boolean; children: React.ReactNode }) {
  return (
    <div className="demo-in flex items-start gap-3">
      <Glyph id={id} className="size-8 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-[13px] font-semibold">{name}</p>
        <div className={`rounded-xl rounded-tl-sm bg-tile px-3.5 py-2.5 text-sm leading-normal ${strong ? "outline outline-[#f5b83d]" : ""}`}>
          {children}
        </div>
      </div>
    </div>
  );
}

function Reply({ who, children }: { who: string; children: React.ReactNode }) {
  return (
    <div className="demo-in self-end text-right">
      <p className="mb-1 text-[13px] font-semibold">{who}</p>
      <p className="rounded-xl rounded-tr-sm bg-ink px-3.5 py-2.5 text-sm text-paper">{children}</p>
    </div>
  );
}
