import type { Locale } from "./index";

/** The four solutions, in the order the copy lists them (`services.items`, `stack.groups`, `contact.topics`). */
export const solutionKeys = ["automation", "agents", "platforms", "immersive"] as const;
/** Every page below the home page. */
export const pageKeys = [...solutionKeys, "consulting"] as const;
export type PageKey = (typeof pageKeys)[number];

/** The address of each page. Each language has its own, for search engines. */
export const slugs: Record<Locale, Record<PageKey, string>> = {
  en: {
    automation: "business-process-automation",
    agents: "ai-agents-for-business",
    platforms: "custom-web-platforms",
    immersive: "immersive-websites",
    consulting: "technology-consulting",
  },
  it: {
    automation: "automazione-processi-aziendali",
    agents: "agenti-ai-aziendali",
    platforms: "sviluppo-piattaforme-web",
    immersive: "siti-web-immersivi",
    consulting: "consulenza-tecnologica",
  },
};

export const homePath = (lang: Locale) => `/${lang}/`;
export const pagePath = (lang: Locale, key: PageKey) => `/${lang}/${slugs[lang][key]}/`;
export const pageFromSlug = (lang: Locale, slug: string) => pageKeys.find((key) => slugs[lang][key] === slug);
