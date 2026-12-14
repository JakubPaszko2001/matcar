"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content";
import { GalleryImage } from "./gallery-image";

export function Gallery({ gallery, close }: Pick<Dictionary, "gallery" | "close">) {
  const viewer = useRef<HTMLDialogElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const touch = useRef(0);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"all" | "single">("all");
  const [index, setIndex] = useState<number | null>(null);
  const photos = gallery.photos;
  const photo = index === null ? null : photos[index];

  useEffect(() => {
    const dialog = viewer.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (open && view === "single") backRef.current?.focus();
  }, [open, view]);

  const openAll = () => {
    setView("all");
    setIndex(null);
    setOpen(true);
  };
  const openPhoto = (next: number) => {
    setView("single");
    setIndex(next);
    setOpen(true);
  };
  const backToAll = () => {
    setView("all");
    setIndex(null);
  };
  const move = (step: number) => setIndex(current =>
    current === null ? current : (current + step + photos.length) % photos.length,
  );
  const closeViewer = () => {
    viewer.current?.close();
    setOpen(false);
  };

  return (
    <>
      <div className="work-grid" id="projects">
        {photos.slice(0, 4).map((item, i) => (
          <button key={item.src} className="tile" aria-label={`${gallery.enlarge} · ${item.title}`} aria-haspopup="dialog"
            data-reveal onClick={() => openPhoto(i)}>
            <GalleryImage
              photo={item}
              sizes={i === 0 || i === 3 ? "(max-width: 640px) 88vw, 50vw" : "(max-width: 640px) 88vw, 33vw"}
            />
            <span className="work-caption">
              <span className="work-no">0{i + 1}</span>{item.title}
              <span className="round"><ArrowUpRight /></span>
            </span>
          </button>
        ))}
      </div>
      <div className="expand-projects">
        <button type="button" className="pill secondary gallery-all-button" aria-haspopup="dialog" onClick={openAll}>
          {gallery.more} ({photos.length})
        </button>
      </div>
      <dialog ref={viewer} className="gallery-dialog"
        aria-label={view === "all" ? gallery.allTitle : `${gallery.title} ${gallery.accent}`}
        onClose={() => { setOpen(false); setView("all"); setIndex(null); }}
        onClick={event => { if (event.target === event.currentTarget) closeViewer(); }}
        onKeyDown={event => {
          if (view !== "single") return;
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        {open && (view === "all" ? (
          <div className="gallery-modal">
            <div className="gallery-modal-head">
              <div>
                <h2>{gallery.allTitle}</h2>
                <p className="gallery-modal-note">{gallery.allNote}</p>
              </div>
              <button type="button" className="round" aria-label={close} onClick={closeViewer}><X /></button>
            </div>
            <div className="gallery-modal-grid">
              {photos.map((item, i) => (
                <button key={item.src} type="button" className="gallery-modal-tile"
                  aria-label={`${gallery.enlarge} · ${item.title}`} onClick={() => openPhoto(i)}>
                  <GalleryImage
                    photo={item}
                    sizes="(max-width: 640px) 45vw, (max-width: 820px) 30vw, 23vw"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : photo && index !== null && (
          <figure className="gallery-viewer" aria-live="polite">
            <div className="gallery-viewer-bar">
              <button ref={backRef} type="button" className="gallery-back" aria-label={gallery.back} onClick={backToAll}>
                <ArrowLeft size={17} />{gallery.allTitle}
              </button>
              <button type="button" className="round" aria-label={close} onClick={closeViewer}><X /></button>
            </div>
            <div className="gallery-viewer-image"
              onTouchStart={event => { touch.current = event.touches[0].clientX; }}
              onTouchEnd={event => {
                const delta = event.changedTouches[0].clientX - touch.current;
                if (Math.abs(delta) > 55) move(delta < 0 ? 1 : -1);
              }}>
              <GalleryImage
                key={photo.src}
                photo={photo}
                sizes="(max-width: 820px) 92vw, 1400px"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <figcaption className="viewer-caption">
              <button type="button" className="round" onClick={() => move(-1)} aria-label={gallery.previous}><ArrowLeft /></button>
              <span className="gallery-caption-text"><span className="text-brand">{index + 1} / {photos.length}</span>{photo.title}</span>
              <button type="button" className="round" onClick={() => move(1)} aria-label={gallery.next}><ArrowRight /></button>
            </figcaption>
          </figure>
        ))}
      </dialog>
    </>
  );
}
