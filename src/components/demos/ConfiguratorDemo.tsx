"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n";
import { lampTurn } from "./lampTurn";
import { AppWindow, Choices, useOnScreen } from "./kit";

// Three.js needs the browser, and only loads once the demo is on screen.
const Lamp = dynamic(() => import("./Lamp"), { ssr: false });

const colours = [
  { hex: "#2f4df0", metal: false },
  { hex: "#efe6d2", metal: false },
  { hex: "#3a3d46", metal: false },
  { hex: "#c8733f", metal: true },
];

const canDraw = () => {
  const probe = document.createElement("canvas");
  return Boolean(probe.getContext("webgl2"));
};

export function ConfiguratorDemo({ copy }: { copy: Dictionary["pages"]["demos"]["configurator"] }) {
  const root = useRef<HTMLDivElement>(null);
  const { visible, seen } = useOnScreen(root, 0.05);
  const last = useRef({ x: 0, time: 0 });
  const [shape, setShape] = useState(0);
  const [colour, setColour] = useState(0);
  const [on, setOn] = useState(true);
  const [explode, setExplode] = useState(0);

  const onDown = (event: React.PointerEvent) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    lampTurn.held = true;
    lampTurn.speed = 0;
    last.current = { x: event.clientX, time: event.timeStamp };
  };
  const onMove = (event: React.PointerEvent) => {
    if (!lampTurn.held) return;
    const by = (event.clientX - last.current.x) * 0.01;
    const time = Math.max(8, event.timeStamp - last.current.time) / 1000;
    lampTurn.angle += by;
    lampTurn.speed = Math.max(-8, Math.min(8, by / time));
    last.current = { x: event.clientX, time: event.timeStamp };
  };
  const onUp = () => {
    lampTurn.held = false;
  };

  const legend = "mb-2.5 text-[13px] text-muted";

  return (
    <div ref={root}>
      <AppWindow title={copy.window}>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_340px]">
          <div
            role="img"
            aria-label={copy.alt}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            className="relative h-[440px] cursor-grab touch-pan-y bg-[#101218] select-none active:cursor-grabbing lg:h-[640px]"
          >
            {seen &&
              (canDraw() ? (
                <Lamp
                  look={{ shape, colour: colours[colour].hex, metal: colours[colour].metal, on, explode }}
                  active={visible}
                  still={window.matchMedia("(prefers-reduced-motion: reduce)").matches}
                />
              ) : (
                <p className="p-6 text-sm">{copy.failed}</p>
              ))}
            <span className="pointer-events-none absolute bottom-4 left-5 font-mono text-xs text-muted">{copy.drag}</span>
          </div>
          <div className="flex flex-col gap-7 border-t border-rule p-5 md:p-7 lg:border-t-0 lg:border-l">
            <div>
              <p className={legend}>{copy.shape}</p>
              <Choices label={copy.shape} options={copy.shapes} value={shape} onChange={setShape} />
            </div>
            <div>
              <p className={legend}>{copy.colour}</p>
              <div role="group" aria-label={copy.colour} className="flex gap-3">
                {copy.colours.map((name, index) => (
                  <button
                    key={name}
                    type="button"
                    aria-label={name}
                    aria-pressed={index === colour}
                    onClick={() => setColour(index)}
                    style={{ background: colours[index].hex }}
                    className={`size-11 cursor-pointer rounded-full ring-offset-3 ring-offset-paper ${index === colour ? "ring-2 ring-ink" : "ring-1 ring-rule hover:ring-ink"}`}
                  />
                ))}
              </div>
            </div>
            <div>
              <p className={legend}>{copy.light}</p>
              <Choices label={copy.light} options={[copy.on, copy.off]} value={on ? 0 : 1} onChange={(index) => setOn(index === 0)} />
            </div>
            <label className="block">
              <span className={`block ${legend}`}>{copy.explode}</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={explode}
                onChange={(event) => setExplode(Number(event.target.value))}
                className="h-6 w-full cursor-pointer accent-cobalt"
              />
            </label>
            <div className="mt-auto border-t border-rule pt-5">
              <p className={legend}>{copy.yours}</p>
              <p className="font-display text-2xl font-semibold tracking-[-0.02em]">
                {copy.shapes[shape]}, {copy.colours[colour].toLowerCase()}
              </p>
            </div>
          </div>
        </div>
      </AppWindow>
    </div>
  );
}
