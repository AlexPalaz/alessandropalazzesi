"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

/** The "Solutions" entry of the wide-screen navigation: a button that opens the list of pages. */
export function SolutionsMenu({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onOutside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onOutside);
    window.addEventListener("focusin", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onOutside);
      window.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <div ref={root} className="relative hidden lg:block">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex cursor-pointer items-center gap-2 py-3.5 transition-colors hover:text-cobalt"
      >
        {label}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={`size-3 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M3 5.5l5 5 5-5" />
        </svg>
      </button>
      <ul id={listId} hidden={!open} className="absolute top-full left-0 w-[290px] border border-ink bg-paper">
        {links.map((link, index) => (
          <li key={link.href} className="border-b border-rule last:border-b-0">
            <Link
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 px-4 py-3.5 transition-colors hover:text-cobalt"
            >
              <span className="text-cobalt">{String(index + 1).padStart(2, "0")}</span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
