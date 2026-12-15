import { ArrowDown, ArrowRight, Play, Plus } from "lucide-react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Europe } from "@/components/europe";
import { Label } from "@/components/label";
import { Vehicle } from "@/components/vehicle";
import { Footer } from "@/components/footer";
import { Gallery } from "@/components/gallery";
import { Contact } from "@/components/contact";
import { Trust } from "@/components/trust";
import { Process } from "@/components/process";
import { Reveals } from "@/components/animation";
import { dictionary } from "@/content";
import { countryKeys, pageMetadata, pagePath, serviceKeys, type CountryKey } from "@/content/pages";
import { StructuredData } from "@/components/structured-data";
import { preload } from "react-dom";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return pageMetadata((await params).lang);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = dictionary(lang);
  const { nav, hero, about, gallery } = t;
  const mapLinks = Object.fromEntries(countryKeys.map(country => [
    country,
    serviceKeys.map(key => ({ label: t.services[key].short, href: pagePath(lang, key, country) })),
  ])) as Record<CountryKey, { label: string; href: string }[]>;
  preload("/images/scania.avif", {
    as: "image", type: "image/avif", fetchPriority: "high", media: "(min-width: 761px)",
  });
  preload("/images/scania-mobile.avif", {
    as: "image", type: "image/avif", fetchPriority: "high", media: "(max-width: 760px) and (orientation: portrait)",
  });
  return (
    <>
      <StructuredData lang={lang} />
      <Header nav={nav} menu={t.menu} close={t.close} quote={t.quote} />
      <main>
        <Hero hero={hero}>
          <div className="wrap">
            <div className="intro">
              <p className="kicker">{hero.label}</p>
              <h1>{hero.first}<br />{hero.second} <span className="text-brand">{hero.accent}</span></h1>
              <p className="summary">{hero.description}</p>
              <div className="actions flex">
                <a className="pill primary" href="#kontakt"><ArrowRight />{t.quote}</a>
                <a className="pill secondary" href="#realizacje"><span className="play"><Play /></span>{hero.gallery}</a>
              </div>
            </div>
          </div>
        </Hero>
        <section id="o-firmie" className="about">
          <div className="wrap about-inner">
            <div data-reveal>
              <Label number="01">{nav["o-firmie"]}</Label>
              <h2>{about.title}<br /><span className="text-brand">{about.accent}</span></h2>
              <p className="body-copy">{about.description}</p>
              <p className="body-copy mt-4">{about.detail}</p>
              <a className="text-link" href="#uslugi">{about.more}<ArrowDown size={18} /></a>
            </div>
            <Europe content={t.map} links={mapLinks} />
          </div>
        </section>

        <section id="uslugi" className="services block-pad">
          <div className="wrap">
            <div data-reveal>
              <Label number="02">{t.servicesLabel}</Label>
              <h2>{t.offerTitle}</h2>
            </div>
            {serviceKeys.map(key => (
              <details name="service" key={key} className="offer" data-reveal>
                <summary>
                  <Vehicle type={key} />
                  <span>{t.services[key].name}</span>
                  <span className="round"><Plus /></span>
                </summary>
                <div>
                  <p className="body-copy">{t.services[key].text}</p>
                  <a href={pagePath(lang, key)} className="text-link">
                    {t.services[key].heading}<ArrowRight size={18} />
                  </a>
                </div>
              </details>
            ))}
          </div>
        </section>

        <Trust content={t.trust} lang={lang} />

        <Process content={t.process} />

        <section id="realizacje" className="portfolio block-pad">
          <div className="wrap">
            <div data-reveal>
              <Label number="05">{nav.realizacje}</Label>
              <h2>{gallery.title} <span className="text-brand">{gallery.accent}</span></h2>
            </div>
            <Gallery gallery={gallery} close={t.close} />
          </div>
        </section>
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <Reveals />
    </>
  );
}
