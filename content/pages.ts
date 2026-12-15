import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dictionary, locales, type Dictionary } from "./index";
import { defaultLocale, site } from "./config";

export type ServiceKey = keyof Dictionary["services"];
export const serviceKeys = Object.keys(dictionary(defaultLocale).services) as ServiceKey[];
export type CountryKey = keyof Dictionary["map"]["countries"];
export const countryKeys = Object.keys(dictionary(defaultLocale).map.countries) as CountryKey[];
export type LegalKey = keyof Dictionary["legal"]["pages"];
export const legalKeys = Object.keys(dictionary(defaultLocale).legal.pages) as LegalKey[];

export function serviceKey(lang: string, slug: string) {
  const { services } = dictionary(lang);
  return serviceKeys.find(key => services[key].slug === slug) ?? notFound();
}

export function countryKey(lang: string, slug: string) {
  const { countries } = dictionary(lang).map;
  return countryKeys.find(key => countries[key].slug === slug) ?? notFound();
}

export function pagePath(lang: string, key?: ServiceKey, country?: CountryKey) {
  if (!key) return `/${lang}`;
  const servicePath = `/${lang}/${dictionary(lang).services[key].slug}`;
  return country ? `${servicePath}/${dictionary(lang).map.countries[country].slug}` : servicePath;
}

export function alternates(lang: string, key?: ServiceKey, country?: CountryKey) {
  const url = (code: string) => site + pagePath(code, key, country);
  return {
    canonical: url(lang),
    languages: {
      ...Object.fromEntries(locales.map(code => [code, url(code)])),
      "x-default": url(defaultLocale),
    },
  };
}

export function legalPath(lang: string, key: LegalKey) {
  return `/${lang}/${dictionary(lang).legal.pages[key].slug}`;
}

export function legalAlternates(lang: string, key: LegalKey) {
  const url = (code: string) => site + legalPath(code, key);
  return {
    canonical: url(lang),
    languages: {
      ...Object.fromEntries(locales.map(code => [code, url(code)])),
      "x-default": url(defaultLocale),
    },
  };
}

export function pageMetadata(lang: string, key?: ServiceKey, country?: CountryKey): Metadata {
  const t = dictionary(lang);
  const title = key && country
    ? `${t.transport} ${t.services[key].accent} ${t.map.countries[country].to} | Matcar`
    : key
      ? t.services[key].title
      : t.meta.title;
  const description = key && country
    ? t.directions.pages[key][country].description
    : key
      ? t.services[key].description
      : t.meta.description;
  const links = alternates(lang, key, country);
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

export function legalPageMetadata(lang: string, key: LegalKey): Metadata {
  const t = dictionary(lang);
  const page = t.legal.pages[key];
  const links = legalAlternates(lang, key);
  return {
    metadataBase: new URL(site),
    title: page.title, description: page.description, alternates: links,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website", siteName: "Matcar", locale: t.meta.locale,
      title: page.title, description: page.description,
      alternateLocale: locales.filter(code => code !== lang).map(code => dictionary(code).meta.locale),
      url: links.canonical,
      images: [{ url: "/images/matcar.jpg", width: 1200, height: 630, alt: t.hero.frames[0].alt }],
    },
  };
}
