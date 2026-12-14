import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionary, locales, type Dictionary } from "./index";
import { defaultLocale, site } from "./config";

export type ServiceKey = keyof Dictionary["services"];
export const serviceKeys = Object.keys(dictionary(defaultLocale).services) as ServiceKey[];

export function serviceKey(lang: string, slug: string) {
  const { services } = dictionary(lang);
  return serviceKeys.find(key => services[key].slug === slug) ?? notFound();
}

export function pagePath(lang: string, key?: ServiceKey) {
  return key ? `/${lang}/${dictionary(lang).services[key].slug}` : `/${lang}`;
}

export function alternates(lang: string, key?: ServiceKey) {
  const url = (code: string) => site + pagePath(code, key);
  return {
    canonical: url(lang),
    languages: {
      ...Object.fromEntries(locales.map(code => [code, url(code)])),
      "x-default": url(defaultLocale),
    },
  };
}

export function pageMetadata(lang: string, key?: ServiceKey): Metadata {
  const t = dictionary(lang);
  const { title, description } = key ? t.services[key] : t.meta;
  const links = alternates(lang, key);
  return {
    metadataBase: new URL(site),
    title, description, alternates: links,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website", siteName: "Matcar", locale: t.meta.locale, title, description,
      alternateLocale: locales.filter(code => code !== lang).map(code => dictionary(code).meta.locale),
      url: links.canonical,
      images: [{ url: "/images/matcar.jpg", width: 1200, height: 630, alt: t.hero.frames[0].alt }],
    },
  };
}
