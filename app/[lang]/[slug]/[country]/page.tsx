import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { Header } from "@/components/header";
import { Label } from "@/components/label";
import { Footer } from "@/components/footer";
import { Vehicle } from "@/components/vehicle";
import { Reveals } from "@/components/animation";
import { StructuredData } from "@/components/structured-data";
import { Contact } from "@/components/contact";
import { Blueprint } from "@/components/blueprint";
import { dictionary } from "@/content";
import {
  countryKey, countryKeys, pageMetadata, pagePath,
  serviceKey, serviceKeys,
} from "@/content/pages";

type Props = { params: Promise<{ lang: string; slug: string; country: string }> };

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { lang: string; slug: string } }) {
  const { countries } = dictionary(params.lang).map;
  return countryKeys.map(country => ({ country: countries[country].slug }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, slug, country } = await params;
  return pageMetadata(lang, serviceKey(lang, slug), countryKey(lang, country));
}

export default async function DirectionPage({ params }: Props) {
  const { lang, slug, country: countrySlug } = await params;
  const key = serviceKey(lang, slug);
  const country = countryKey(lang, countrySlug);
  const t = dictionary(lang);
  const service = t.services[key];
  const countryData = t.map.countries[country];
  const direction = t.directions.pages[key][country];
  const home = pagePath(lang);
  const position = countryKeys.indexOf(country);
  const previous = countryKeys.at(position - 1)!;
  const next = countryKeys[(position + 1) % countryKeys.length];

  return (
    <>
      <StructuredData lang={lang} service={key} country={country} />
      <Header nav={t.nav} menu={t.menu} close={t.close} quote={t.quote} home={home} />
      <main id="start">
        <div className="service-hero direction-hero">
          <div className="wrap service-inner">
            <div className="intro">
              <nav aria-label={t.breadcrumb} className="mb-7 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <a href={home} className="hover:underline">{t.nav.start}</a>
                <ChevronRight className="text-brand" size={15} />
                <a href={pagePath(lang, key)} className="hover:underline">{service.name}</a>
                <ChevronRight className="text-brand" size={15} />
                <span aria-current="page">{countryData.name}</span>
              </nav>
              <h1>{t.transport} <span className="text-brand">{service.accent}</span> <span>{countryData.to}</span></h1>
              <p className="body-copy">{direction.intro}</p>
              <a className="pill primary mt-8" href="#kontakt"><ArrowRight />{t.quote}</a>
            </div>
            <Blueprint vehicle={key} points={service.callouts} label={t.guide}>
              <Vehicle type={key} />
            </Blueprint>
          </div>
          <nav className="wrap switch-service" aria-label={t.map.directions}>
            <a href={pagePath(lang, key, previous)}
              aria-label={`${t.directions.previousDirection} · ${t.map.countries[previous].name}`}>
              <ArrowLeft />{t.map.countries[previous].name}
            </a>
            <span>0{position + 1} <i /> 0{countryKeys.length}</span>
            <a href={pagePath(lang, key, next)}
              aria-label={`${t.directions.nextDirection} · ${t.map.countries[next].name}`}>
              {t.map.countries[next].name}<ArrowRight />
            </a>
          </nav>
        </div>

        <section className="guide-section block-pad">
          <div className="wrap guide">
            <div className="guide-title" data-reveal>
              <Label number="01">{t.directions.label}</Label>
              <h2>{countryData.name}</h2>
              <p className="body-copy">{countryData.description}</p>
              <ul className="direction-cities" aria-label={t.directions.citiesLabel}>
                {countryData.cities.map(city => <li key={city.key}>{city.name}</li>)}
              </ul>
              <a className="text-link" href={pagePath(lang, key)}>
                {t.directions.backToService}<ArrowRight size={18} />
              </a>
            </div>
            <div>
              {direction.faq.map((item, index) => (
                <div key={item.q} className="guide-step" data-reveal>
                  <h3><span aria-hidden="true">0{index + 1}</span>{item.q}</h3>
                  <p className="body-copy">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="direction-band">
          <div className="wrap">
            <div className="direction-group">
              <p className="direction-band-label">{t.directions.otherDirections}</p>
              <nav className="direction-links" aria-label={t.directions.otherDirections}>
                {countryKeys.filter(item => item !== country).map(item => (
                  <a key={item} href={pagePath(lang, key, item)}>
                    {t.map.countries[item].name}<ArrowUpRight size={16} />
                  </a>
                ))}
              </nav>
            </div>
            <div className="direction-group">
              <p className="direction-band-label">{t.directions.otherServices}</p>
              <nav className="direction-links" aria-label={t.directions.otherServices}>
                {serviceKeys.filter(item => item !== key).map(item => (
                  <a key={item} href={pagePath(lang, item, country)}>
                    {t.services[item].short}<ArrowUpRight size={16} />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>

        <Contact lang={lang} current={key} />
      </main>
      <Footer lang={lang} current={key} />
      <Reveals />
    </>
  );
}
