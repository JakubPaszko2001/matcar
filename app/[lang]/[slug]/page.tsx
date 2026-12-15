import { ArrowRight, ChevronRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/header";
import { Label } from "@/components/label";
import { Footer } from "@/components/footer";
import { Vehicle } from "@/components/vehicle";
import { Reveals } from "@/components/animation";
import { StructuredData } from "@/components/structured-data";
import { dictionary } from "@/content";
import { Contact } from "@/components/contact";
import { Blueprint } from "@/components/blueprint";
import { GalleryImage } from "@/components/gallery-image";
import { countryKeys, pageMetadata, pagePath, serviceKey, serviceKeys } from "@/content/pages";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  return pageMetadata(lang, serviceKey(lang, slug));
}

export default async function ServicePage({ params }: Props) {
  const { lang, slug } = await params;
  const key = serviceKey(lang, slug);
  const t = dictionary(lang);
  const service = t.services[key];
  const home = pagePath(lang);
  const position = serviceKeys.indexOf(key);
  const previous = serviceKeys.at(position - 1)!;
  const next = serviceKeys[(position + 1) % serviceKeys.length];
  const photo = t.gallery.photos.find(item => item.key === key) ?? t.gallery.photos[[0, 5, 3][position]];

  return (
    <>
      <StructuredData lang={lang} service={key} />
      <Header nav={t.nav} menu={t.menu} close={t.close} quote={t.quote} home={home} />
      <main id="start">
        <div className="service-hero">
          <div className="wrap service-inner">
            <div className="intro">
              <nav aria-label={t.breadcrumb} className="mb-7 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <a href={home} className="hover:underline">{t.nav.start}</a>
                <ChevronRight className="text-brand" size={15} />
                <span aria-current="page">{service.name}</span>
              </nav>
              <h1>{t.transport} <span className="text-brand">{service.accent}</span></h1>
              <p className="body-copy">{service.text}</p>
              <a className="pill primary mt-8" href="#kontakt"><ArrowRight />{t.quote}</a>
            </div>
            <Blueprint vehicle={key} points={service.callouts} label={t.guide}>
              <Vehicle type={key} />
            </Blueprint>
          </div>
          <nav className="wrap switch-service" aria-label={t.servicesLabel}>
            <a href={pagePath(lang, previous)} aria-label={`${t.previousService} · ${t.services[previous].short}`}>
              <ArrowLeft />{t.services[previous].short}
            </a>
            <span>0{position + 1} <i /> 0{serviceKeys.length}</span>
            <a href={pagePath(lang, next)} aria-label={`${t.nextService} · ${t.services[next].short}`}>
              {t.services[next].short}<ArrowRight />
            </a>
          </nav>
        </div>
        <section className="guide-section block-pad">
          <div className="wrap guide">
            <div className="guide-title" data-reveal>
              <Label number="01">{t.guide}</Label>
              <h2>{service.heading}</h2>
              <a className="guide-photo" href={home + "#realizacje"} aria-label={t.photoLink}>
                <GalleryImage photo={photo} sizes="(max-width: 820px) 88vw, 480px" />
                <span>{t.nav.realizacje}<ArrowUpRight size={21} /></span>
              </a>
            </div>
            <div>
              {service.sections.map((section, index) => (
                <div key={section.title} className="guide-step" data-reveal>
                  <h3><span aria-hidden="true">0{index + 1}</span>{section.title}</h3>
                  <p className="body-copy">{section.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="direction-band">
          <div className="wrap">
            <p className="direction-band-label">{t.map.directions}</p>
            <nav className="direction-links" aria-label={t.map.directions}>
              {countryKeys.map(country => (
                <a key={country} href={pagePath(lang, key, country)}>
                  {t.map.countries[country].to}<ArrowUpRight size={16} />
                </a>
              ))}
            </nav>
          </div>
        </section>
        <Contact lang={lang} current={key} />
      </main>
      <Footer lang={lang} current={key} />
      <Reveals />
    </>
  );
}
