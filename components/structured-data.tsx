import { dictionary } from "@/content";
import { address, company as companyName, contact, site } from "@/content/config";
import { pagePath, serviceKeys, type CountryKey, type ServiceKey } from "@/content/pages";

export function StructuredData({ lang, service, country }: { lang: string; service?: ServiceKey; country?: CountryKey }) {
  const t = dictionary(lang);
  const url = site + pagePath(lang, service, country);
  const home = site + pagePath(lang);
  const company = { "@id": site + "/#matcar" };
  const website = { "@id": site + "/#website" };
  const current = { "@id": url + "#webpage" };
  const breadcrumbs = { "@id": url + "#breadcrumbs" };
  const details = service && country
    ? {
        title: `${t.transport} ${t.services[service].accent} ${t.map.countries[country].to} | Matcar`,
        description: t.directions.pages[service][country].description,
      }
    : service ? t.services[service] : t.meta;
  const offer = (key: ServiceKey, area?: CountryKey) => {
    const link = site + pagePath(lang, key, area);
    return {
      "@type": "Service", "@id": link + "#service", url: link,
      name: area ? `${t.services[key].name} ${t.map.countries[area].to}` : t.services[key].name,
      description: area ? t.directions.pages[key][area].description : t.services[key].text,
      provider: company,
      areaServed: area
        ? { "@type": "Country", name: t.map.countries[area].name }
        : { "@type": "AdministrativeArea", name: "European Union" },
    };
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...company, "@type": "Organization", name: "Matcar", legalName: companyName, vatID: contact.vat, url: site,
        telephone: contact.phone, email: contact.office,
        address: { "@type": "PostalAddress", ...address },
        image: site + "/images/matcar.jpg",
      },
      { ...website, "@type": "WebSite", url: site, name: "Matcar", publisher: company },
      {
        ...current, "@type": "WebPage", url, name: details.title, description: details.description,
        isPartOf: website, inLanguage: lang,
        ...(service ? { mainEntity: { "@id": offer(service, country)["@id"] }, breadcrumb: breadcrumbs } : { about: company }),
      },
      ...(service ? [
        offer(service, country),
        {
          ...breadcrumbs, "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t.nav.start, item: home },
            ...(country ? [{
              "@type": "ListItem", position: 2, name: t.services[service].name,
              item: site + pagePath(lang, service),
            }] : []),
            { "@type": "ListItem", position: country ? 3 : 2, name: country ? t.map.countries[country].name : t.services[service].name, item: url },
          ],
        },
        ...(country ? [{
          "@type": "FAQPage", "@id": url + "#faq",
          mainEntity: t.directions.pages[service][country].faq.map(item => ({
            "@type": "Question", name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }] : []),
      ] : serviceKeys.map(key => offer(key))),
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
