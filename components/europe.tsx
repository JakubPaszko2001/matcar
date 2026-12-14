import Image from "next/image";
import { address } from "@/content/config";

// Illustrative arcs using the same projection as scripts/map.mjs.
const routes = [
  [194, 507, 290, 234], [279, 330, 422, 159], [323, 248, 451, 133],
  [374, 406, 395, 272], [421, 476, 507, 312], [500, 110, 518, 133],
  [628, 424, 675, 310],
];

export function Europe() {
  return (
    <div className="europe" aria-hidden="true" data-reveal="map">
      <Image unoptimized src="/images/europa.webp" width={1640} height={1320} alt="" />
      <svg viewBox="0 0 820 660" fill="none">
        {routes.map(([x, y, cx, cy], i) => (
          <g key={x}>
            <path className="course" pathLength="1" d={`M570 240 Q${cx} ${cy} ${x} ${y}`}
              style={{ animationDelay: `${i * 0.08}s` }} />
            <circle cx={x} cy={y} r="9" stroke="currentColor" strokeOpacity=".5" />
            <circle cx={x} cy={y} r="4" fill="currentColor" />
          </g>
        ))}
        <circle cx="570" cy="240" r="26" className="beacon" stroke="currentColor"/>
        <circle cx="570" cy="240" r="15" fill="currentColor" fillOpacity=".35" />
        <circle cx="570" cy="240" r="7" fill="white" stroke="currentColor" strokeWidth="3" />
        <text x="594" y="227" fill="white">{address.addressLocality}</text>
      </svg>
    </div>
  );
}
