import { ArrowUp } from "lucide-react";
import { dictionary } from "@/content";
import { contact } from "@/content/config";
import { legalKeys, legalPath, type ServiceKey, pagePath } from "@/content/pages";
import { Logo } from "./logo";
import { ServiceLinks } from "./service-links";

export function Footer({ lang, current }: { lang: string; current?: ServiceKey }) {
  const t = dictionary(lang);
  return (
    <footer className="site-end">
      <div className="wrap">
        <div className="footer-head">
          <ServiceLinks lang={lang} current={current} />
          <a href="#start" className="round" aria-label={t.top}><ArrowUp /></a>
        </div>
        <a href={current ? pagePath(lang) : "#start"} className="signature" aria-label={t.nav.start}><Logo /></a>
        <div className="footer-line">
          <p>© {new Date().getFullYear()} Matcar</p>
          <a href={`mailto:${contact.accounts}`}>{t.contact.accounts} · {contact.accounts}</a>
          <a href={contact.tel}>{contact.phone}</a>
        </div>
        <nav className="footer-legal" aria-label={t.legal.label}>
          {legalKeys.map(key => (
            <a key={key} href={legalPath(lang, key)}>{t.legal.links[key]}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
