import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Contact, Hero, Method, Profile, Services, Strip } from "@/components/Sections";
import { getDictionary, hasLocale } from "@/i18n";
import { homePath, pagePath, solutionKeys } from "@/i18n/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    alternates: { canonical: homePath(lang), languages: { en: homePath("en"), it: homePath("it") } },
  };
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header dict={dict} lang={lang} />
      <main id="content" className="relative z-10">
        <Hero dict={dict} />
        <Strip
          label={dict.strip.label}
          groups={dict.strip.groups}
          hrefs={solutionKeys.map((key) => pagePath(lang, key))}
        />
        <Services dict={dict} lang={lang} />
        <Profile dict={dict} lang={lang} />
        <Method dict={dict} />
        <Contact dict={dict} scene />
      </main>
    </>
  );
}
