import type { Dictionary } from "@/content";
import { Label } from "./label";
import { Stats } from "./stats";

export function Trust({ content, lang }: { content: Dictionary["trust"]; lang: string }) {
  return (
    <section id="zaufanie" className="trust block-pad">
      <div className="wrap">
        <div data-reveal>
          <Label number="03">{content.label}</Label>
          <h2>{content.title} <span className="text-brand">{content.accent}</span></h2>
        </div>
        <Stats stats={content.stats} lang={lang} />
        <div className="partners" data-reveal>
          <p className="partners-label">{content.partnersLabel}</p>
          <ul className="sr-only">
            {content.partners.map(partner => <li key={partner.src}>{partner.alt}</li>)}
          </ul>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map(group => (
                <div className="marquee-group" key={group}>
                  {[0, 1, 2].flatMap(repeat => content.partners.map(partner => (
                    <img key={`${repeat}-${partner.src}`} src={`/loga_firm/${partner.src}`} alt=""
                      loading="lazy" decoding="async" />
                  )))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
