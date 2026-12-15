import type { MetadataRoute } from "next";
import { locales } from "@/content";
import { alternates, countryKeys, legalAlternates, legalKeys, serviceKeys } from "@/content/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(lang => [
    ...[undefined, ...serviceKeys].map(key => {
      const { canonical, languages } = alternates(lang, key);
      return { url: canonical, alternates: { languages } };
    }),
    ...serviceKeys.flatMap(key => countryKeys.map(country => {
      const { canonical, languages } = alternates(lang, key, country);
      return { url: canonical, alternates: { languages } };
    })),
    ...legalKeys.map(key => {
      const { canonical, languages } = legalAlternates(lang, key);
      return { url: canonical, alternates: { languages } };
    }),
  ]);
}
