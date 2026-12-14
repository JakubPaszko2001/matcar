import { notFound } from "next/navigation";
import { pl } from "./pl";

export type Dictionary = typeof pl;
const translations = { pl } satisfies Record<string, Dictionary>;
export const locales = Object.keys(translations);

export function dictionary(lang: string): Dictionary {
  if (!Object.hasOwn(translations, lang)) notFound();
  return translations[lang as keyof typeof translations];
}
