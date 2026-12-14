"use client";

import { useEffect } from "react";
import { animate } from "motion/mini";

export function Reveals() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.classList.add("arrived");
        if (!reduced.matches) {
          const photo = entry.target.classList.contains("tile");
          animate(entry.target, photo
            ? { clipPath: ["inset(0 0 100% 0)", "inset(0 0 0% 0)"] }
            : { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] },
            { duration: photo ? 0.85 : 0.7, ease: [0.2, 0.7, 0.2, 1] });
        }
      }
    }, { rootMargin: "0px 0px 20px 0px" });
    document.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}
