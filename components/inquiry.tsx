"use client";

import { ArrowUpRight, ArrowLeftRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/content";
import { contact } from "@/content/config";
import type { ServiceKey } from "@/content/pages";

type Props = {
  labels: Dictionary["contact"];
  typeLabel: string;
  choices: { key: ServiceKey; short: string; name: string; hint: string }[];
  current?: ServiceKey;
};

export function Inquiry({ labels, choices, current, typeLabel }: Props) {
  const [selected, select] = useState(current);
  const service = choices.find(choice => choice.key === selected);
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");
  function swap(form: HTMLFormElement) {
    const from = form.elements.namedItem("from") as HTMLInputElement;
    const to = form.elements.namedItem("to") as HTMLInputElement;
    [from.value, to.value] = [to.value, from.value];
    setCopied(false);
    setFallback("");
  }

  const fields = ["from", "to", "date", "name", "phone", "load"] as const;

  return (
    <form className="inquiry" aria-label={labels.form} data-reveal onChange={() => { setCopied(false); setFallback(""); }}
      onSubmit={async event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const lines = fields.map(key => `${labels[key]}: ${data.get(key)}`);
        if (service) lines.unshift(service.name);
        const body = lines.join("\r\n");
        if ((event.nativeEvent as SubmitEvent).submitter?.id === "copy") {
          try {
            await navigator.clipboard.writeText(body);
            setCopied(true);
          } catch {
            setFallback(body);
          }
        } else {
          window.location.href = `mailto:${contact.office}?subject=${encodeURIComponent(labels.subject)}&body=${encodeURIComponent(body)}`;
        }
      }}>
      <h3>{labels.form}</h3>
      <div className="cargo-types" role="group" aria-label={typeLabel}>
        {choices.map(choice => (
          <button type="button" key={choice.key} aria-pressed={selected === choice.key} onClick={() => {
            select(selected === choice.key ? undefined : choice.key);
            setCopied(false);
            setFallback("");
          }}>{choice.short}</button>
        ))}
      </div>
      {fields.map(key => <div key={key} className={`field field-${key}`}>
        <label>
        {labels[key]}
        {key === "load" ?
          <textarea name={key} required rows={2} maxLength={350} placeholder={service?.hint ?? labels.details} /> :
          <input name={key} required type={key === "date" ? "date" : key === "phone" ? "tel" : "text"}
            autoComplete={key === "name" ? "name" : key === "phone" ? "tel" : "off"}
            placeholder={key === "from" || key === "to" ? labels.city : undefined} maxLength={80} />}
        </label>
        {key === "from" && <button type="button" className="swap" aria-label={labels.swap}
          title={labels.swap} onClick={e => swap(e.currentTarget.form!)}>
          <ArrowLeftRight size={17} />
        </button>}
      </div>)}
      <div className="col-span-full flex flex-wrap items-center gap-5">
        <button className="pill primary" type="submit">{labels.send}<ArrowUpRight /></button>
        <button className="inline-flex items-center gap-2 text-sm hover:text-brand" type="submit" id="copy">
          {copied ? <Check size={16} /> : <Copy size={16} />}<span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
        </button>
      </div>
      <p className="note col-span-full text-xs leading-relaxed">{labels.note}</p>
      {fallback && <textarea className="col-span-full" readOnly aria-label={labels.copy} rows={6} value={fallback} onFocus={e => e.target.select()} />}
    </form>
  );
}
