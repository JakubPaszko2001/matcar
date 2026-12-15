"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import type { Dictionary } from "@/content";
import { Logo } from "./logo";

type Labels = Pick<Dictionary, "nav" | "menu" | "close" | "quote">;

export function Header({ nav, menu, close, quote, home = "", contact = "#kontakt" }: Labels & { home?: string; contact?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("start");
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = Object.keys(nav).map(id => document.getElementById(id)!);
    function update() {
      setScrolled(window.scrollY > 30);
      if (home) {
        const contactSection = document.getElementById("kontakt");
        setActive(contactSection && contactSection.getBoundingClientRect().top < window.innerHeight * .35 ? "kontakt" : "");
        return;
      }
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
      const current = sections.filter(section => section.getBoundingClientRect().top < window.innerHeight * 0.35);
      setActive(bottom ? "kontakt" : current.at(-1)?.id ?? "start");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [nav, home]);

  return (
    <header className={`mast ${open ? "open" : ""} ${scrolled ? "scrolled" : ""}`}
      onKeyDown={e => {
        if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
      }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}>
      <div className="wrap flex items-center justify-between">
        <a href={home || "#start"} aria-label={nav.start}><Logo /></a>
        <button ref={toggle} type="button" className="toggle" aria-controls="links" aria-expanded={open}
          aria-label={open ? close : menu} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="links" aria-label={menu} className="flex font-display">
          {Object.entries(nav).map(([id, label]) =>
            <a key={id} aria-current={active === id && (!home || id === "kontakt") ? "location" : undefined}
              href={id === "kontakt" ? contact : `${home}#${id}`}>{label}</a>
          )}
        </nav>
        <a href={contact} className="pill primary mini"><Phone fill="currentColor" />{quote}</a>
      </div>
    </header>
  );
}
