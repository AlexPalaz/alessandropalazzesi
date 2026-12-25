import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n";
import { pagePath, solutionKeys } from "@/i18n/routes";
import { site } from "@/site.config";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";
import { ArrowOut, ArrowRight, ButtonDot, StageSlot, Title, primaryButton, textLink, twoDigits, wrap } from "./ui";

const SECTION_COUNT = 5;

function SceneIndex({ index }: { index: number }) {
  return (
    <span className="font-mono text-[13px] text-muted">
      {twoDigits(index)} / {String(SECTION_COUNT).padStart(2, "0")}
    </span>
  );
}

export function Hero({ dict }: { dict: Dictionary }) {
  const { hero } = dict;
  return (
    <section id="top" data-scene="0" className="relative flex min-h-svh flex-col">
      <StageSlot scene={0} className="mt-16 h-[42svh] md:mt-[88px]" />
      <div className={`${wrap} flex flex-1 flex-col justify-end pt-5 pb-10 xl:justify-center xl:pt-[120px] xl:pb-8`}>
        <div className="flex max-w-[860px] flex-col gap-6 md:gap-7">
          <p className="kicker">{hero.kicker}</p>
          <Title as="h1" lines={hero.title} className="text-[clamp(3.25rem,8.6vw,7.75rem)]" />
          <p className="max-w-[540px] text-base leading-[1.55] text-body md:text-[19px]">{hero.body}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="#contact"
              className={primaryButton}
            >
              <ButtonDot />
              {hero.cta}
            </a>
            <a
              href="#services"
              className="inline-flex h-[52px] items-center justify-center text-[15px] font-semibold underline underline-offset-[6px] transition-colors hover:text-cobalt"
            >
              {hero.secondary}
            </a>
          </div>
        </div>
      </div>
      {/* Solid ground: the particles in flight pass behind this bar, never over its text. */}
      <div className="relative bg-paper">
       <div className={wrap}>
        <div className="flex flex-col gap-5 border-t border-ink py-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8 xl:py-8">
          <dl className="grid grid-cols-3 gap-x-4 xl:flex xl:gap-x-12">
            {hero.stats.map((stat) => (
              <div key={stat.value} className="flex flex-col-reverse justify-end gap-1 xl:flex-row-reverse xl:items-baseline xl:gap-3">
                <dt className="text-xs leading-snug text-muted sm:text-sm">{stat.label}</dt>
                <dd className="font-display text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap text-cobalt sm:text-2xl xl:text-[28px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
            {[
              { href: site.github, name: "GitHub", label: hero.github },
              { href: site.linkedin, name: "LinkedIn", label: hero.linkedin },
            ]
              .filter((profile) => profile.href)
              .map((profile) => (
                <li key={profile.name}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={profile.label}
                    className="flex h-11 items-center justify-between gap-2.5 rounded-full border border-ink px-5 text-sm font-semibold transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    {profile.name}
                    <ArrowOut />
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
      </div>
    </section>
  );
}

/**
 * A small isometric drawing of the stack: four plates, with the one this
 * group stands for lifted and filled. `active` counts from the top (0) down.
 */
function LayerGlyph({ active }: { active: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 56 58" className="h-[58px] w-14 shrink-0 overflow-visible">
      {[3, 2, 1, 0].map((layer) => {
        const on = layer === active;
        const y = 10 + layer * 9 - (on ? 4 : 0);
        return (
          <polygon
            key={layer}
            points={`28,${y} 52,${y + 10} 28,${y + 20} 4,${y + 10}`}
            fill={on ? "var(--cobalt)" : "var(--paper)"}
            stroke={on ? "var(--cobalt)" : "var(--ink)"}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        );
      })}
    </svg>
  );
}

/**
 * A slim strip of four groups, each with its layer of the stack drawn beside
 * it: the four solutions on the home page, the technologies on the consulting
 * page. The solid ground covers the stage, so the particles never run behind
 * the text.
 */
export function Strip({
  label,
  groups,
  hrefs,
}: {
  label: string;
  groups: { label: string; items: string[] }[];
  hrefs?: string[];
}) {
  return (
    <aside aria-label={label} className="relative border-y border-ink bg-paper">
      <dl className={`${wrap} grid grid-cols-1 gap-x-8 gap-y-5 py-5 sm:grid-cols-2 xl:grid-cols-[1fr_1.25fr_1.15fr_1fr]`}>
        {groups.map((group, index) => (
          <div key={group.label} className="flex items-center gap-4">
            <LayerGlyph active={index} />
            <div className="flex min-w-0 flex-col gap-1">
              <dt className="flex items-baseline gap-2.5 font-mono text-xs tracking-[0.06em] uppercase">
                <span className="text-cobalt">{twoDigits(index)}</span>
                {hrefs ? (
                  <Link href={hrefs[index]} className="py-1 underline-offset-4 transition-colors hover:text-cobalt hover:underline">
                    {group.label}
                  </Link>
                ) : (
                  <span>{group.label}</span>
                )}
              </dt>
              <dd className="text-sm leading-snug text-body">
                {/* The separator belongs to the name before it, so a line never starts with a dot. */}
                {group.items.map((item, at) => (
                  <span key={item}>
                    <span className="whitespace-nowrap">
                      {item}
                      {at < group.items.length - 1 && " ·"}
                    </span>{" "}
                  </span>
                ))}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function Services({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const { services } = dict;
  return (
    <section id="services" data-scene="1" className="relative flex min-h-svh items-center pt-24 pb-8 md:pt-24">
      <div className={wrap}>
        <div className="flex max-w-[620px] flex-col gap-5">
          <div className="flex items-baseline justify-between">
            <p className="kicker">{services.kicker}</p>
            <SceneIndex index={1} />
          </div>
          <Title lines={services.title} className="text-[clamp(2.5rem,4.4vw,3.75rem)] leading-none" />
          <StageSlot scene={1} className="h-[40svh]" />
          <ol className="border-t border-ink xl:mt-2">
            {services.items.map((item, index) => (
              <li key={item.name} className="flex gap-5 border-b border-rule py-3.5">
                <span className="w-7 shrink-0 pt-2 font-mono text-[13px] text-cobalt">
                  {twoDigits(index)}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[24px] leading-tight font-semibold tracking-[-0.02em] md:text-[28px]">
                    {item.name}
                  </h3>
                  <p className="text-[15px] leading-normal font-semibold md:text-base">{item.claim}</p>
                  <p className="text-[15px] leading-normal text-body md:text-base">{item.desc}</p>
                  <p className="font-mono text-xs leading-normal text-muted">{item.examples.join(" · ")}</p>
                  <Link href={pagePath(lang, solutionKeys[index])} className={`${textLink} self-start`}>
                    {item.cta}
                    <ArrowRight />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/**
 * Use cases: four situations a visitor may recognise, one open at a time. The
 * stage draws a frame of cells left almost empty, with four built blocks, one
 * per case, lighting up in turn.
 *
 * Not on the page for now. To bring it back: render it after Services in
 * `page.tsx`, add its link in `Header.tsx` and renumber the `SceneIndex`es.
 */
export function Cases({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const { cases } = dict;
  return (
    <section id="cases" data-scene="2" className="relative flex min-h-svh items-center pt-24 pb-8 md:pt-24">
      <div className={wrap}>
        <div className="flex max-w-[620px] flex-col gap-5">
          <div className="flex items-baseline justify-between">
            <p className="kicker">{cases.kicker}</p>
            <SceneIndex index={2} />
          </div>
          <Title lines={cases.title} className="text-[clamp(2.5rem,4.4vw,3.75rem)] leading-none" />
          <p className="max-w-[500px] text-base leading-[1.55] text-body md:text-[18px]">{cases.body}</p>
          <StageSlot scene={2} className="h-[40svh]" />
          <div className="border-t border-ink xl:mt-2">
            {cases.items.map((item, index) => (
              <details key={item.name} name="cases" open={index === 0} className="group border-b border-rule">
                <summary className="flex cursor-pointer list-none gap-5 py-4 transition-colors hover:text-cobalt [&::-webkit-details-marker]:hidden">
                  <span className="w-7 shrink-0 pt-1.5 font-mono text-[13px] text-cobalt">{twoDigits(index)}</span>
                  <h3 className="flex-1 font-display text-[22px] leading-tight font-semibold tracking-[-0.02em] md:text-[24px]">
                    {item.name}
                  </h3>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="mt-1.5 size-4 shrink-0 transition-transform group-open:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 2v12M2 8h12" />
                  </svg>
                </summary>
                <div className="flex flex-col gap-2.5 pb-5 pl-12">
                  <p className="font-mono text-xs text-muted">{item.tags}</p>
                  <p className="text-[15px] leading-normal text-body md:text-base">{item.desc}</p>
                  <p className="text-[15px] leading-normal md:text-base">
                    <span className="font-semibold text-cobalt">{cases.benefit}:</span> {item.benefit}
                  </p>
                  <Link href={`${pagePath(lang, solutionKeys[index])}#demo`} className={`${textLink} self-start`}>
                    {dict.pages.demos.tryCase}
                    <ArrowRight />
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Profile: who does the work, where they have worked, and the two ways to hire them. */
export function Profile({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const { profile } = dict;
  const modeLinks = ["#contact", pagePath(lang, "consulting")];
  return (
    <section id="profile" data-scene="3" className="relative flex min-h-svh items-center pt-24 pb-10 md:pt-[104px]">
      <div className={wrap}>
        <div className="flex max-w-[816px] flex-col gap-6">
          <div className="flex items-baseline justify-between gap-6">
            <p className="kicker">{profile.kicker}</p>
            <SceneIndex index={2} />
          </div>
          <Title lines={profile.title} className="text-[clamp(2.5rem,4.4vw,3.75rem)] leading-none" />
          <StageSlot scene={3} className="h-[40svh]" />
          <div className="flex max-w-[620px] flex-col gap-4">
            {profile.body.map((paragraph) => (
              <p key={paragraph} className="text-base leading-[1.55] text-body md:text-[18px]">
                {paragraph}
              </p>
            ))}
          </div>

          <h3 className="mt-4 font-display text-[26px] leading-tight font-semibold tracking-[-0.025em] md:text-[32px]">
            {profile.timeline}
          </h3>
          <ol className="border-t border-ink">
            {profile.items.map((client, index) => (
              <li
                key={client.name}
                className="grid grid-cols-1 gap-x-6 gap-y-1.5 border-b border-rule py-4 md:grid-cols-[132px_minmax(0,1fr)_200px]"
              >
                <span className="font-mono text-[13px] text-muted md:pt-1.5">
                  <span className="text-cobalt">{twoDigits(index)}</span> · {client.years}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-display text-[22px] leading-[1.15] font-semibold tracking-[-0.02em] md:text-[24px]">
                    {client.name}
                  </h4>
                  <p className="text-[15px] leading-[1.45] text-body">{client.desc}</p>
                </div>
                <span className="font-mono text-xs leading-normal text-muted md:pt-1.5 md:text-right">{client.role}</span>
              </li>
            ))}
          </ol>

          <h3 className="mt-4 font-display text-[26px] leading-tight font-semibold tracking-[-0.025em] md:text-[32px]">
            {profile.modesTitle}
          </h3>
          <div className="grid border-t border-ink md:grid-cols-2">
            {profile.modes.map((mode, index) => (
              <div
                key={mode.name}
                className="flex flex-col items-start gap-3 border-b border-rule py-5 md:border-b-0 md:first:border-r md:first:pr-8 md:last:pl-8"
              >
                <h4 className="font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]">{mode.name}</h4>
                <p className="text-[15px] leading-normal text-body">{mode.desc}</p>
                <ul className="flex flex-col gap-1.5 text-[15px] text-body">
                  {mode.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-3">
                      <span aria-hidden="true" className="size-[7px] shrink-0 -translate-y-px rounded-full bg-cobalt" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href={modeLinks[index]} className={textLink}>
                  {mode.cta}
                  <ArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type RouteCopy = { start: string; end: string; steps: { name: string; desc: string }[] };

/**
 * Four captions on a line at the bottom of scene 4. The stage draws the same
 * route in 3D above them, each stop standing over its caption's marker
 * (`data-route-anchor`, read by the scroll director). The captions have a
 * solid ground, so the 3D never runs behind the text.
 */
export function Route({ start, end, steps }: RouteCopy) {
  const last = steps.length - 1;
  return (
    <div className="relative bg-paper">
      <ol className={`${wrap} grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4`}>
        {steps.map((step, index) => (
          <li key={step.name} className="relative flex flex-col gap-2 border-t border-ink pt-7 pr-8 pb-8 xl:pb-10">
            <span
              data-route-anchor
              aria-hidden="true"
              className={`absolute top-0 left-0 -translate-y-1/2 rounded-full ${
                index === 0
                  ? "size-[13px] border-2 border-cobalt bg-paper"
                  : index === last
                    ? "size-[15px] bg-cobalt"
                    : "size-[9px] bg-cobalt"
              }`}
            />
            <p className="flex items-baseline gap-3 font-mono text-[13px]">
              <span className="text-cobalt">{twoDigits(index)}</span>
              {index === 0 && <span className="tracking-[0.06em] text-muted uppercase">{start}</span>}
              {index === last && <span className="tracking-[0.06em] text-muted uppercase">{end}</span>}
            </p>
            <h3 className="font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]">{step.name}</h3>
            <p className="max-w-[300px] text-[15px] leading-normal text-body">{step.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Method: the route every project takes, from the problem to the release. */
export function Method({ dict }: { dict: Dictionary }) {
  const { method } = dict;
  return (
    <section id="method" data-scene="4" className="relative flex min-h-svh flex-col pt-24 md:pt-[112px]">
      <div className={`${wrap} flex flex-1 flex-col`}>
        <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between xl:gap-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline gap-6">
              <p className="kicker">{method.kicker}</p>
              <SceneIndex index={3} />
            </div>
            <Title lines={method.title} className="text-[clamp(2.5rem,4.4vw,3.75rem)] leading-none" />
          </div>
          <div className="flex max-w-[500px] flex-col items-start gap-2 xl:pt-9">
            <p className="text-base leading-[1.55] text-body md:text-[18px]">{method.body}</p>
            <a href="#contact" className={textLink}>
              {method.cta}
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
      <StageSlot scene={4} className="mt-4 h-[32svh]" />
      <Route start={method.start} end={method.end} steps={method.steps} />
    </section>
  );
}

/**
 * Contact, at the end of every page. On the home page it is scene 5; elsewhere
 * it stands on solid ground, with the page's own subject already chosen.
 */
export function Contact({ dict, topic, scene = false }: { dict: Dictionary; topic?: number; scene?: boolean }) {
  const { contact } = dict;
  return (
    <section
      id="contact"
      data-scene={scene ? 5 : undefined}
      className={`relative flex flex-col ${scene ? "min-h-svh" : "border-t border-ink bg-paper"}`}
    >
      {scene && <StageSlot scene={5} className="mt-16 h-[34svh] md:mt-[88px]" />}
      <div className={`${wrap} flex flex-1 flex-col pb-14 ${scene ? "pt-5 xl:pt-[120px]" : "pt-24 md:pt-[120px]"}`}>
        <div className="flex max-w-[700px] flex-col gap-7">
          <div className="flex items-baseline gap-6">
            <p className="kicker">{contact.kicker}</p>
            {scene && <SceneIndex index={4} />}
          </div>
          <Title lines={contact.title} className="text-[clamp(2.5rem,5.4vw,5rem)]" />
          <p className="max-w-[560px] text-base leading-[1.55] text-body md:text-[18px]">{contact.body}</p>
          {site.booking && (
            <a href={site.booking} target="_blank" rel="noreferrer" className={`${primaryButton} self-start`}>
              <ButtonDot />
              {contact.booking}
              <ArrowOut />
            </a>
          )}
          <ContactForm email={site.email} copy={contact.form} topic={topic} />
          <div className="flex flex-col items-start gap-3 border-t border-rule pt-6">
            <p className="font-display text-xl font-medium tracking-[-0.02em] md:text-[24px]">{contact.or}</p>
            <CopyEmail
              email={site.email}
              labels={{ copy: contact.copy, copied: contact.copied, copyLabel: contact.copyLabel }}
            />
            <div className="flex flex-wrap gap-x-7">
              <a href={site.linkedin} target="_blank" rel="noreferrer" className={textLink}>
                {contact.linkedin}
                <ArrowOut />
              </a>
              <a href={site.github} target="_blank" rel="noreferrer" className={textLink}>
                {contact.github}
                <ArrowOut />
              </a>
            </div>
          </div>
        </div>
      </div>
      <footer className={wrap}>
        <div className="flex flex-col gap-1 border-t border-ink py-6 font-mono text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <span>{contact.rights}</span>
          <span className="text-muted">{contact.place}</span>
        </div>
      </footer>
    </section>
  );
}
