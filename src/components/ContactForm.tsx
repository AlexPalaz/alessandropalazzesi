"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/i18n";
import { copyText } from "@/lib/copyText";
import { ButtonDot, primaryButton } from "./ui";

type Props = {
  email: string;
  copy: Dictionary["contact"]["form"];
  /** Which of `copy.topics` is chosen at first. The last one ("I don't know yet") when missing. */
  topic?: number;
};

const field =
  "w-full border-b border-ink bg-transparent py-2.5 text-base text-ink outline-none transition-colors focus:border-cobalt focus-visible:outline-2 focus-visible:outline-offset-4";

/**
 * Writes the enquiry for the visitor. The site is static and has no server, so
 * the form prepares an email and the visitor sends it. A mailto link needs a
 * mail app set up, so the same message can also be copied.
 */
export function ContactForm({ email, copy, topic = copy.topics.length - 1 }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState("");

  /** The subject and text of the email, or null while a required field is missing. */
  const compose = () => {
    if (!form.current?.reportValidity()) return null;
    const data = new FormData(form.current);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const lines = [
      `${copy.name}: ${value("name")}`,
      `${copy.email}: ${value("email")}`,
      value("company") && `${copy.company}: ${value("company")}`,
      `${copy.topic} ${value("topic")}`,
    ].filter(Boolean);
    return { subject: `${value("topic")} — ${value("name")}`, text: `${lines.join("\n")}\n\n${value("message")}` };
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const mail = compose();
    if (!mail) return;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.text.replaceAll("\n", "\r\n"))}`;
    setStatus(copy.opened);
  };

  const onCopy = async () => {
    const mail = compose();
    if (mail && (await copyText(mail.text))) setStatus(copy.copied);
  };

  const label = "flex flex-col gap-1 font-mono text-[13px] text-muted";

  return (
    <form ref={form} onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className={label}>
          {copy.name}
          <input name="name" required autoComplete="name" className={`${field} font-sans`} />
        </label>
        <label className={label}>
          {copy.email}
          <input name="email" type="email" required autoComplete="email" className={`${field} font-sans`} />
        </label>
        <label className={label}>
          {`${copy.company} (${copy.optional})`}
          <input name="company" autoComplete="organization" className={`${field} font-sans`} />
        </label>
        <label className={label}>
          {copy.topic}
          <select name="topic" defaultValue={copy.topics[topic]} className={`${field} cursor-pointer font-sans`}>
            {copy.topics.map((name) => (
              <option key={name} className="bg-paper">
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className={label}>
        {copy.message}
        <textarea name="message" required rows={4} data-lenis-prevent className={`${field} resize-y font-sans leading-normal`} />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className={primaryButton}>
          <ButtonDot />
          {copy.send}
        </button>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full border border-ink px-7 text-[15px] font-semibold transition-colors hover:border-cobalt hover:text-cobalt"
        >
          {copy.copy}
        </button>
      </div>
      <p aria-live="polite" className={`text-sm leading-normal ${status ? "text-cobalt" : "text-muted"}`}>
        {status || copy.note}
      </p>
    </form>
  );
}
