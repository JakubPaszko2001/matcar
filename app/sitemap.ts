import type { MetadataRoute } from "next";
import { locales } from "@/content";
import { alternates, serviceKeys } from "@/content/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap(lang => [undefined, ...serviceKeys].map(key => {
    const { canonical, languages } = alternates(lang, key);
    return { url: canonical, alternates: { languages } };
  }));
}
