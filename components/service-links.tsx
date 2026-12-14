import { ArrowUpRight } from "lucide-react";
import { dictionary } from "@/content";
import { pagePath, serviceKeys, type ServiceKey } from "@/content/pages";

export function ServiceLinks({ lang, current }: { lang: string; current?: ServiceKey }) {
  const t = dictionary(lang);
  return (
    <nav aria-label={current ? t.related : t.servicesLabel}
      className="flex flex-wrap gap-x-9 gap-y-4 font-display text-xl">
      {serviceKeys.filter(key => key !== current).map(key => (
        <a key={key} href={pagePath(lang, key)} className="inline-flex items-center gap-2 hover:text-brand">
          {t.services[key].name}<ArrowUpRight size={18} className="text-brand" />
        </a>
      ))}
    </nav>
  );
}
