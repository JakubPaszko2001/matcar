"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import type { Dictionary } from "@/content";

export function Hero({ hero, children }: { hero: Dictionary["hero"]; children: ReactNode }) {
  const [selected, setSelected] = useState(0);
  const [display, setDisplay] = useState({ visible: 0, previous: -1 });
  const touch = useRef({ x: 0, y: 0 });
  const frames = hero.frames;
  function move(step: number) {
    const next = (selected + frames.length + step) % frames.length;
    setSelected(next);
    if (display.previous === next) setDisplay({ visible: next, previous: display.visible });
  }

  return (
    <section id="start" className="hero relative isolate flex items-center overflow-hidden"
      onTouchStart={e => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - touch.current.x;
        const dy = e.changedTouches[0].clientY - touch.current.y;
        if (!e.touches.length && Math.abs(dx) > Math.max(65, Math.abs(dy) * 2)) move(dx < 0 ? 1 : -1);
      }}>
      <div className="scenery">
        {frames.map(({ src, alt }, i) => (i === selected || i === display.visible || i === display.previous) && (
          <picture key={src} aria-hidden={i !== display.visible} className={i === display.visible ? "shown" : i === display.previous ? "previous" : ""}>
            <source media="(max-width: 760px) and (orientation: portrait)" type="image/avif" srcSet={`/images/${src}-mobile.avif`} />
            <source media="(max-width: 760px) and (orientation: portrait)" type="image/webp" srcSet={`/images/${src}-mobile.webp`} />
            <source type="image/avif" srcSet={`/images/${src}.avif`} />
            <source type="image/webp" srcSet={`/images/${src}.webp`} />
            <img src={`/images/${src}.webp`} alt={alt} fetchPriority="high" width="1600" height="1200"
              onLoad={() => {
                if (selected === i && display.visible !== i) setDisplay({ visible: i, previous: display.visible });
              }} />
          </picture>
        ))}
      </div>
      {children}
      <div className="wrap hero-console">
        <a className="discover" href="#o-firmie"><ArrowDown size={19} />{hero.scroll}</a>
        <div className="frames">
          <span className="frame-count" aria-live="polite">
            <span className="sr-only">{frames[selected].alt}</span>
            <span key={selected}>{String(selected + 1).padStart(2, "0")}</span>
            <span className="meter"><i style={{ transform: `scaleX(${(selected + 1) / frames.length})` }} /></span>
            <span>{String(frames.length).padStart(2, "0")}</span>
          </span>
          <button className="round" type="button" aria-label={hero.previous} onClick={() => move(-1)}><ArrowLeft /></button>
          <button className="round" type="button" aria-label={hero.next} onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
