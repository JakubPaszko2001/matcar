"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Dictionary } from "@/content";

export function Gallery({ gallery, close }: Pick<Dictionary, "gallery" | "close">) {
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [index, setIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const photos = gallery.photos;
  const move = (step: number) => setIndex(i => ((i ?? 0) + step + photos.length) % photos.length);
  const photo = photos[index ?? 0];

  return (
    <>
      <div className="work-grid" id="projects">
        {photos.slice(0, expanded ? photos.length : 4).map(({ src, title, alt }, i) => (
          <button key={src} className="tile" aria-label={`${gallery.enlarge} · ${title}`} aria-haspopup="dialog" data-reveal
            onClick={() => { setIndex(i); viewer.current?.showModal(); }}>
            <Image unoptimized src={`/images/${src}-small.webp`} fill alt={alt} className="object-cover" />
            <span className="work-caption">
              <span className="work-no">0{i + 1}</span>{title}
              <span className="round"><ArrowUpRight /></span>
            </span>
          </button>
        ))}
      </div>
      <div className="expand-projects">
        <button type="button" aria-expanded={expanded} aria-controls="projects" className="pill secondary"
          onClick={() => {
            setExpanded(!expanded);
            if (expanded) document.querySelector("#realizacje")?.scrollIntoView();
            else requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(".tile:nth-child(5)")?.focus());
          }}>
          {expanded ? <Minus /> : <Plus />}{expanded ? gallery.fewer : gallery.more}
        </button>
      </div>
      <dialog ref={viewer} aria-label={gallery.title + " " + gallery.accent} onClose={() => setIndex(null)}
        onClick={e => { if (e.target === e.currentTarget) viewer.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}>
        <button className="round absolute top-5 right-5 z-10" aria-label={close} onClick={() => viewer.current?.close()}><X /></button>
        {index !== null && <figure aria-live="polite">
          <div className="relative h-[61dvh] w-[92vw]"
            onTouchStart={e => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
              const dx = e.changedTouches[0].clientX - touch.current;
              if (Math.abs(dx) > 55) move(dx < 0 ? 1 : -1);
            }}>
            <Image key={photo.src} unoptimized loading="eager" fill src={`/images/${photo.src}.webp`} alt={photo.alt} className="object-contain" />
          </div>
          <figcaption className="viewer-caption">
            <button className="round" onClick={() => move(-1)} aria-label={gallery.previous}><ArrowLeft /></button>
            <span className="sm:min-w-72"><span className="mr-3 text-brand">{index + 1} / {photos.length}</span>{photo.title}</span>
            <button className="round" onClick={() => move(1)} aria-label={gallery.next}><ArrowRight /></button>
          </figcaption>
          <div className="filmstrip">
            {photos.map((item, i) => (
              <button key={item.src} type="button" aria-pressed={index === i} aria-label={item.title}
                onClick={() => setIndex(i)}>
                <Image src={`/images/${item.src}-small.webp`} unoptimized fill alt="" className="object-cover" />
              </button>
            ))}
          </div>
        </figure>}
      </dialog>
    </>
  );
}
