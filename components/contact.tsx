import { Building2, Hash, Mail, MapPin, Phone } from "lucide-react";
import { dictionary } from "@/content";
import { company, contact } from "@/content/config";
import { serviceKeys, type ServiceKey } from "@/content/pages";
import { Inquiry } from "./inquiry";
import { Label } from "./label";

export function Contact({ lang, current }: { lang: string; current?: ServiceKey }) {
  const t = dictionary(lang);
  const choices = serviceKeys.map(key => {
    const { name, short, hint } = t.services[key];
    return { key, name, short, hint };
  });
  return (
    <section id="kontakt" className="contact block-pad">
      <div className="wrap contact-inner">
        <div data-reveal>
          <Label number={current ? "02" : "06"}>{t.nav.kontakt}</Label>
          <h2>{t.contact.title}<br /><span className="text-brand">{t.contact.accent}</span></h2>
          <p className="body-copy">{t.contact.description}</p>
          <address className="not-italic">
            <p className="company"><Building2 />{company}</p>
            <a className="phone" href={contact.tel}><Phone />{contact.phone}</a>
            <a href={`mailto:${contact.office}`}><Mail />{contact.office}</a>
            <p><MapPin />{contact.address}</p>
            <p className="vat"><Hash />VAT: {contact.vat}</p>
          </address>
        </div>
        <Inquiry labels={t.contact} typeLabel={t.serviceType} choices={choices} current={current} />
      </div>
    </section>
  );
}
