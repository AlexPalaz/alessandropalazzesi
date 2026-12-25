import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n";
import { type PageKey, homePath, pagePath, solutionKeys } from "@/i18n/routes";
import { MobileMenu } from "./MobileMenu";
import { SolutionsMenu } from "./SolutionsMenu";
import { ThemeToggle } from "./ThemeToggle";

/** `page` is the page being shown; without it, the home page. */
export function Header({ dict, lang, page }: { dict: Dictionary; lang: Locale; page?: PageKey }) {
  const other: Locale = lang === "en" ? "it" : "en";
  // Home sections are plain anchors on the home page, and links back to it elsewhere.
  const home = page ? homePath(lang) : "";
  const solutions = solutionKeys.map((key) => ({ href: pagePath(lang, key), label: dict.pages.items[key].kicker }));
  const links = [
    { href: pagePath(lang, "consulting"), label: dict.nav.consulting },
    { href: `${home}#profile`, label: dict.nav.profile },
  ];
  const contact = { href: "#contact", label: dict.nav.contact };

  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-paper/75 backdrop-blur-md">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        {dict.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[88px] md:px-16">
        <Link
          href={page ? home : "#top"}
          aria-label="Alessandro Palazzesi"
          className="py-2 font-display text-[22px] font-bold tracking-[-0.02em] md:text-[24px]"
        >
          {/* The full name where there is room, the initials on a phone. */}
          <span className="xl:hidden">AP</span>
          <span className="hidden xl:inline">Alessandro Palazzesi</span>
          <span className="text-cobalt">.</span>
        </Link>
        <nav className="flex items-center gap-3 font-mono text-[13px] lg:gap-7">
          <SolutionsMenu label={dict.nav.services} links={solutions} />
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden py-3.5 transition-colors hover:text-cobalt lg:block"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={contact.href}
            className="hidden h-11 items-center rounded-full bg-ink px-5 font-semibold text-paper transition-transform hover:-translate-y-0.5 sm:flex"
          >
            {contact.label}
          </a>
          <Link
            href={page ? pagePath(other, page) : homePath(other)}
            hrefLang={other}
            aria-label={dict.nav.otherLangLabel}
            className="flex h-11 items-center px-1 text-muted transition-colors hover:text-cobalt"
          >
            {dict.nav.otherLang}
          </Link>
          <ThemeToggle toDark={dict.nav.themeToDark} toLight={dict.nav.themeToLight} />
          <MobileMenu
            solutions={solutions}
            links={[...links, contact]}
            openLabel={dict.nav.menuOpen}
            closeLabel={dict.nav.menuClose}
          />
        </nav>
      </div>
    </header>
  );
}
