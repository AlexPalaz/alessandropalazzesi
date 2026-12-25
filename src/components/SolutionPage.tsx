import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n";
import { type PageKey, pageKeys, pagePath } from "@/i18n/routes";
import { Calculator } from "./Calculator";
import { AgentsDemo } from "./demos/AgentsDemo";
import { ConfiguratorDemo } from "./demos/ConfiguratorDemo";
import { InvoiceDemo } from "./demos/InvoiceDemo";
import { PlatformDemo } from "./demos/PlatformDemo";
import { Contact, Route, Strip } from "./Sections";
import { ArrowRight, ButtonDot, StageSlot, Title, primaryButton, textLink, twoDigits, wrap } from "./ui";

/** The stage scene each page opens with. */
const scenes: Record<PageKey, number> = { automation: 4, agents: 1, platforms: 2, immersive: 0, consulting: 3 };

const sectionTitle = "text-[clamp(2.25rem,4.4vw,3.75rem)] leading-none";

/** Everything below the opening stands on solid ground, so the stage only shows in the opening. */
function Block({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative border-t border-ink bg-paper">
      <div className={`${wrap} py-16 md:py-24`}>{children}</div>
    </section>
  );
}

function Opening({ dict, page }: { dict: Dictionary; page: PageKey }) {
  const copy = dict.pages.items[page];
  const { flow } = dict.pages;
  const scene = scenes[page];
  const cta = (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
      <a href="#contact" className={primaryButton}>
        <ButtonDot />
        {copy.cta}
      </a>
      {page !== "consulting" && (
        <a href="#demo" className={`${textLink} justify-center`}>
          {dict.pages.demos.try}
        </a>
      )}
    </div>
  );

  // Automation opens on the route: an invoice's way from the inbox to the ERP.
  if (page === "automation") {
    return (
      <section id="top" data-scene={scene} className="relative flex min-h-svh flex-col pt-24 md:pt-[128px]">
        <div className={`${wrap} flex flex-1 flex-col`}>
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between xl:gap-16">
            <div className="flex flex-col gap-5">
              <p className="kicker">{copy.kicker}</p>
              <Title as="h1" lines={copy.title} className="text-[clamp(2.75rem,6vw,5.5rem)]" />
            </div>
            <div className="flex max-w-[500px] flex-col gap-6 xl:pt-9">
              <p className="text-base leading-[1.55] text-body md:text-[18px]">{copy.body}</p>
              {cta}
            </div>
          </div>
        </div>
        <StageSlot scene={scene} className="mt-4 h-[32svh]" />
        <Route start={flow.start} end={flow.end} steps={flow.steps} />
      </section>
    );
  }

  return (
    <section id="top" data-scene={scene} className="relative flex min-h-svh flex-col">
      <StageSlot scene={scene} className="mt-16 h-[40svh] md:mt-[88px]" />
      <div className={`${wrap} flex flex-1 flex-col justify-end pt-5 pb-12 xl:justify-center xl:pt-[120px]`}>
        <div className="flex max-w-[660px] flex-col gap-6 md:gap-7">
          <p className="kicker">{copy.kicker}</p>
          <Title as="h1" lines={copy.title} className="text-[clamp(2.75rem,6vw,5.5rem)]" />
          <p className="max-w-[540px] text-base leading-[1.55] text-body md:text-[19px]">{copy.body}</p>
          {cta}
        </div>
      </div>
    </section>
  );
}

/** A made-up application of the solution, to try on the spot. */
function Demo({ dict, lang, page }: { dict: Dictionary; lang: Locale; page: Exclude<PageKey, "consulting"> }) {
  const { demos, catalog } = dict.pages;
  const copy = { automation: demos.invoice, agents: demos.agents, platforms: demos.platform, immersive: demos.configurator }[page];
  return (
    <Block id="demo">
      <div className="mb-10 grid gap-5 xl:grid-cols-2 xl:items-end xl:gap-20">
        <div className="flex flex-col gap-5">
          <p className="kicker">{copy.kicker}</p>
          <Title lines={copy.title} className={sectionTitle} />
        </div>
        <p className="max-w-[540px] text-base leading-[1.55] text-body md:text-[18px]">{copy.body}</p>
      </div>
      {page === "automation" && <InvoiceDemo copy={demos.invoice} lang={lang} />}
      {page === "agents" && <AgentsDemo copy={demos.agents} catalog={catalog.items} />}
      {page === "platforms" && <PlatformDemo copy={demos.platform} lang={lang} />}
      {page === "immersive" && <ConfiguratorDemo copy={demos.configurator} />}
    </Block>
  );
}

/** One page per solution, plus the consulting page. They share the layout; three add a block of their own. */
export function SolutionPage({ dict, lang, page }: { dict: Dictionary; lang: Locale; page: PageKey }) {
  const { pages } = dict;
  const copy = pages.items[page];
  const { calculator, catalog, expertise, principles } = pages;

  return (
    <>
      <Opening dict={dict} page={page} />

      {page !== "consulting" && <Demo dict={dict} lang={lang} page={page} />}

      <Block>
        <div className="grid gap-8 xl:grid-cols-2 xl:gap-20">
          <Title lines={copy.signals.title} className={sectionTitle} />
          <ul className="border-t border-ink">
            {copy.signals.items.map((signal) => (
              <li
                key={signal}
                className="flex items-baseline gap-4 border-b border-rule py-4 font-display text-[20px] leading-snug font-medium tracking-[-0.015em] md:text-[24px]"
              >
                <span aria-hidden="true" className="size-[9px] shrink-0 -translate-y-0.5 rounded-full bg-cobalt" />
                {signal}
              </li>
            ))}
          </ul>
        </div>
      </Block>

      <Block>
        <Title lines={copy.offer.title} className={sectionTitle} />
        <ol className="mt-10 grid gap-x-12 border-t border-ink md:grid-cols-2">
          {copy.offer.items.map((item, index) => (
            <li key={item.name} className="flex gap-5 border-b border-rule py-6">
              <span className="w-7 shrink-0 pt-1.5 font-mono text-[13px] text-cobalt">{twoDigits(index)}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-[24px] leading-tight font-semibold tracking-[-0.02em] md:text-[28px]">
                  {item.name}
                </h3>
                <p className="max-w-[460px] text-[15px] leading-normal text-body md:text-base">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      {page === "automation" && (
        <Block>
          <div className="mb-10 flex flex-col gap-5 md:mb-14">
            <p className="kicker">{calculator.kicker}</p>
            <Title lines={calculator.title} className={sectionTitle} />
            <p className="max-w-[500px] text-base leading-[1.55] text-body md:text-[18px]">{calculator.body}</p>
          </div>
          <Calculator copy={calculator} lang={lang} />
        </Block>
      )}

      {page === "agents" && (
        <Block>
          <div className="mb-10 flex flex-col gap-5">
            <p className="kicker">{catalog.kicker}</p>
            <Title lines={catalog.title} className={sectionTitle} />
            <p className="max-w-[540px] text-base leading-[1.55] text-body md:text-[18px]">{catalog.body}</p>
          </div>
          <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-3">
            {catalog.items.map((agent) => (
              <li key={agent.name} className="flex flex-col gap-3 bg-paper p-6 md:p-7">
                <h3 className="font-display text-[24px] leading-tight font-semibold tracking-[-0.02em]">{agent.name}</h3>
                <p className="text-[15px] leading-normal text-body md:text-base">{agent.desc}</p>
                <dl className="mt-auto flex flex-col gap-3 pt-3 text-sm leading-normal">
                  <div>
                    <dt className="font-mono text-xs text-muted">{catalog.tools}</dt>
                    <dd>{agent.tools}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-muted">{catalog.approval}</dt>
                    <dd>{agent.approval}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Block>
      )}

      {page === "consulting" && (
        <>
          <Block>
            <div className="mb-10 flex flex-col gap-5">
              <p className="kicker">{expertise.kicker}</p>
              <Title lines={expertise.title} className={sectionTitle} />
            </div>
            <ol className="grid gap-x-12 border-t border-ink md:grid-cols-2">
              {expertise.items.map((item, index) => (
                <li key={item.name} className="flex gap-5 border-b border-rule py-6">
                  <span className="w-7 shrink-0 pt-1.5 font-mono text-[13px] text-cobalt">{twoDigits(index)}</span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-[24px] leading-tight font-semibold tracking-[-0.02em]">{item.name}</h3>
                    <p className="text-[15px] leading-normal text-body md:text-base">{item.desc}</p>
                    <p className="font-mono text-xs leading-normal text-muted">{item.tech}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>
          <Strip label={pages.tech.label} groups={pages.tech.groups} />
          <Block>
            <div className="grid gap-8 xl:grid-cols-2 xl:gap-20">
              <div className="flex flex-col gap-5">
                <p className="kicker">{principles.kicker}</p>
                <Title lines={principles.title} className={sectionTitle} />
              </div>
              <ol className="border-t border-ink">
                {principles.items.map((item) => (
                  <li key={item.name} className="flex flex-col gap-1.5 border-b border-rule py-4">
                    <h3 className="font-display text-[22px] leading-tight font-semibold tracking-[-0.02em]">{item.name}</h3>
                    <p className="text-[15px] leading-normal text-body md:text-base">{item.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Block>
        </>
      )}

      <Contact dict={dict} topic={pageKeys.indexOf(page)} />

      <nav aria-label={pages.related} className="relative border-t border-ink bg-paper">
        <div className={`${wrap} flex flex-col gap-3 py-8`}>
          <p className="font-mono text-[13px] text-muted">{pages.related}</p>
          <ul className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-4">
            {pageKeys
              .filter((key) => key !== page)
              .map((key) => (
                <li key={key}>
                  <Link
                    href={pagePath(lang, key)}
                    className="flex min-h-11 items-center gap-2 font-display text-[18px] font-medium transition-colors hover:text-cobalt"
                  >
                    {pages.items[key].kicker}
                    <ArrowRight />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
