import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { SolutionPage } from "@/components/SolutionPage";
import { getDictionary, hasLocale } from "@/i18n";
import { pageFromSlug, pageKeys, pagePath, slugs } from "@/i18n/routes";

export function generateStaticParams({ params }: { params: { lang: string } }) {
  const { lang } = params;
  return hasLocale(lang) ? pageKeys.map((key) => ({ slug: slugs[lang][key] })) : [];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = hasLocale(lang) && pageFromSlug(lang, slug);
  if (!page) return {};
  return {
    ...getDictionary(lang).pages.items[page].meta,
    alternates: {
      canonical: pagePath(lang, page),
      languages: { en: pagePath("en", page), it: pagePath("it", page) },
    },
  };
}

export default async function Page({ params }: PageProps<"/[lang]/[slug]">) {
  const { lang, slug } = await params;
  const page = hasLocale(lang) && pageFromSlug(lang, slug);
  if (!page) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <Header dict={dict} lang={lang} page={page} />
      <main id="content" className="relative z-10">
        <SolutionPage dict={dict} lang={lang} page={page} />
      </main>
    </>
  );
}
