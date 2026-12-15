"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/content";
import { Label } from "./label";

const illustrations = [
  <svg key="inquiry" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="10" width="56" height="52" rx="5" />
    <path d="M8 21h56" opacity=".5" />
    <path d="M18 31h36M18 40h26M18 49h18" opacity=".65" />
    <rect x="72" y="18" width="38" height="26" rx="8" />
    <path d="M82 44l-4 10 12-8" />
    <circle cx="82" cy="31" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="90" cy="31" r="1.6" fill="currentColor" stroke="none" />
    <circle cx="98" cy="31" r="1.6" fill="currentColor" stroke="none" />
  </svg>,
  <svg key="quote" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="10" y="8" width="48" height="64" rx="5" />
    <path d="M22 24h24M22 34h24M22 44h16" opacity=".65" />
    <circle cx="86" cy="42" r="22" />
    <path d="M75 43l7 7 15-17" />
  </svg>,
  <svg key="pickup" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 55V48q0-3 5-4l13-2 11-12q2-2 6-2h18q4 0 7 3l12 11 16 3q7 1 7 5v5H95a9 9 0 0 0-18 0H43a9 9 0 0 0-18 0Z" />
    <path d="M45 32l-6 9h22V31Z" opacity=".55" />
    <path d="M64 31v10h17l-9-10Z" opacity=".55" />
    <path d="M62 42v11M68 46h7" opacity=".35" />
    <path d="M13 48h6M103 47h5" />
    <circle cx="34" cy="55" r="7" />
    <circle cx="34" cy="55" r="3" />
    <circle cx="86" cy="55" r="7" />
    <circle cx="86" cy="55" r="3" />
    <path d="M8 64h104" opacity=".3" />
  </svg>,
  <svg key="delivery" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="28" width="48" height="28" rx="3" />
    <path d="M56 36h14l12 12v8H56Z" />
    <path d="M61 40h7l8 8H61Z" opacity=".55" />
    <circle cx="22" cy="62" r="6" />
    <circle cx="72" cy="62" r="6" />
    <path d="M94 8c-7 0-12 5-12 12 0 9 12 18 12 18s12-9 12-18c0-7-5-12-12-12Z" />
    <path d="M88 20l4 4 8-9" />
  </svg>,
];

export function Process({ content }: { content: Dictionary["process"] }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const height = window.innerHeight || document.documentElement.clientHeight;
      const progress = reduced.matches
        ? 1
        : Math.max(0, Math.min(1, (height - wrap.getBoundingClientRect().top) / (height * 0.75)));
      wrap.style.setProperty("--process-progress", progress.toFixed(3));
    };
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="proces" className="process block-pad">
      <div className="wrap">
        <div data-reveal>
          <Label number="04">{content.label}</Label>
          <h2>{content.title} <span className="text-brand">{content.accent}</span></h2>
        </div>
        <div className="process-wrap" ref={wrapRef}>
          <div className="process-rail" aria-hidden="true"><span /></div>
          <ol className="process-nodes">
            {content.steps.map((step, index) => (
              <li className="process-node" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i aria-hidden="true" />
              </li>
            ))}
          </ol>
          <ol className="process-cards">
            {content.steps.map((step, index) => (
              <li className="process-step" key={step.title} data-reveal>
                <article className="process-card">
                  <h3>{step.title}</h3>
                  <div className="step-art" aria-hidden="true">{illustrations[index]}</div>
                  <p>{step.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
