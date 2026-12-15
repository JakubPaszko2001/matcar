import { ChevronRight } from "lucide-react";
import { dictionary } from "@/content";
import { pagePath, type LegalKey } from "@/content/pages";
import { Footer } from "./footer";
import { Header } from "./header";
import { Reveals } from "./animation";

export function LegalPage({ lang, page }: { lang: string; page: LegalKey }) {
  const t = dictionary(lang);
  const content = t.legal.pages[page];
  const home = pagePath(lang);

  return (
    <>
      <Header nav={t.nav} menu={t.menu} close={t.close} quote={t.quote} home={home} contact={`${home}#kontakt`} />
      <main id="start">
        <section className="legal-page block-pad">
          <div className="wrap legal-wrap">
            <nav aria-label={t.breadcrumb} className="mb-7 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <a href={home} className="hover:underline">{t.nav.start}</a>
              <ChevronRight className="text-brand" size={15} />
              <span aria-current="page">{content.heading}</span>
            </nav>
            <p className="label">{t.legal.label}</p>
            <h1>{content.heading}</h1>
            <p className="legal-updated">{t.legal.updated}</p>
            <p className="body-copy legal-intro">{content.intro}</p>
            {content.sections.map(section => (
              <section key={section.title} className="legal-section" data-reveal>
                <h2>{section.title}</h2>
                {section.paragraphs.map(paragraph => (
                  <p key={paragraph} className="body-copy">{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
      <Reveals />
    </>
  );
}
