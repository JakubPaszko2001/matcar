"use client";

import { useEffect, useRef, useState } from "react";

type Stat = { value: number; suffix: string; label: string };

export function Stats({ stats, lang }: { stats: Stat[]; lang: string }) {
  const [values, setValues] = useState(() => stats.map(stat => stat.value));
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const targets = stats.map(stat => stat.value);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setValues(targets);
      return;
    }

    setValues(targets.map(() => 0));
    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(entries => {
      if (started || !entries.some(entry => entry.isIntersecting)) return;
      started = true;
      observer.disconnect();
      const start = performance.now();
      const duration = 1700;
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValues(targets.map(target => Math.round(target * eased)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [stats]);

  const format = (value: number) => new Intl.NumberFormat(lang).format(value);

  return (
    <div className="trust-stats" ref={statsRef} data-reveal="stats">
      {stats.map((stat, index) => (
        <div className="stat" key={stat.label}>
          <strong>{format(values[index] ?? stat.value)}{stat.suffix && <em>{stat.suffix}</em>}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
