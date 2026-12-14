"use client";

import { useState, type ReactNode } from "react";
import type { Dictionary } from "@/content";
import type { ServiceKey } from "@/content/pages";

// Position pins on the same 300 × 110 drawing as Vehicle.
const pins = {
  cars: [[128, 20], [151, 88], [237, 77]],
  motorcycles: [[82, 29], [194, 20], [219, 77]],
  yachts: [[44, 74], [136, 11], [235, 76]],
};

type Props = {
  vehicle: ServiceKey;
  points: Dictionary["services"][ServiceKey]["callouts"];
  label: string;
  children: ReactNode;
};

export function Blueprint({ vehicle, points, children, label }: Props) {
  const [active, setActive] = useState(0);
  return (
    <div className="blueprint" role="group" aria-label={label}>
      <div className="drawing">
        {children}
        {pins[vehicle].map(([x, y], i) => (
          <button key={x} type="button" className="pin" aria-label={points[i].label}
            style={{ left: x / 3 + "%", top: y / 1.1 + "%" }}
            aria-pressed={active === i} onClick={() => setActive(i)}>
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="spec">
        <div className="spec-tabs">
          {points.map((point, i) => (
            <button key={point.label} type="button" onClick={() => setActive(i)} aria-pressed={active === i}>
              <span>0{i + 1}</span>{point.label}
            </button>
          ))}
        </div>
        <p aria-live="polite"><span key={active}>{points[active].text}</span></p>
      </div>
    </div>
  );
}
