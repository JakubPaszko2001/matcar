import { dictionary } from "@/content";
import { address, company as companyName, contact, site } from "@/content/config";
import { pagePath, serviceKeys, type ServiceKey } from "@/content/pages";

export function StructuredData({ lang, service }: { lang: string; service?: ServiceKey }) {
  const t = dictionary(lang);
  const url = site + pagePath(lang, service);
  const home = site + pagePath(lang);
  const company = { "@id": site + "/#matcar" };
  const website = { "@id": site + "/#website" };
  const current = { "@id": url + "#webpage" };
  const breadcrumbs = { "@id": url + "#breadcrumbs" };
  const details = service ? t.services[service] : t.meta;
  const offer = (key: ServiceKey) => {
    const link = site + pagePath(lang, key);
    return {
      "@type": "Service", "@id": link + "#service", url: link,
      name: t.services[key].name, description: t.services[key].text,
      provider: company, areaServed: { "@type": "AdministrativeArea", name: "European Union" },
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
        ...(service ? { mainEntity: { "@id": offer(service)["@id"] }, breadcrumb: breadcrumbs } : { about: company }),
      },
      ...(service ? [
        offer(service),
        {
          ...breadcrumbs, "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t.nav.start, item: home },
            { "@type": "ListItem", position: 2, name: t.services[service].name, item: url },
          ],
        },
      ] : serviceKeys.map(offer)),
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
