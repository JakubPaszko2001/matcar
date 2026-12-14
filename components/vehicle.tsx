import type { ServiceKey } from "@/content/pages";

function Wheel({ x, y, radius }: { x: number; y: number; radius: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={radius} strokeWidth="3.5" />
      <circle r={radius - 4} strokeWidth="1" />
      {Array.from({ length: 5 }, (_, index) => (
        <path key={index} transform={`rotate(${index * 72})`} d={`M-2 -3L-5 ${4-radius}L2 -3`} strokeWidth="1" />
      ))}
      <circle r="3" fill="currentColor" />
    </g>
  );
}

function Coupe() {
  return <>
    <Wheel x={61} y={78} radius={21} />
    <Wheel x={237} y={78} radius={21} />
    <path d="M36 87 12 83 8 77 13 65 10 54 8 48 39 46Q54 39 76 32L101 23Q113 19 148 19Q172 19 189 26L224 43Q257 46 279 57L289 68 290 80 295 85 261 87Q266 51 236 51Q208 51 211 89L87 89Q90 54 62 52Q37 50 36 87Z" />
    <path d="M72 45 103 28Q110 24 146 24Q165 23 182 29L212 44Z" fill="currentColor" fillOpacity=".13" />
    <path d="M135 25 126 44M141 25 132 44M103 46 101 63 108 81 184 81Q203 77 199 49M116 53h13M205 43l-11-7-7 1 2 5 10 3M13 52l26 2-9 6H13M271 54 255 53 265 60 283 63M286 72l-19 2 6 6 17-1M91 82l8-21-14-9M105 73 195 57M11 75l22 3M89 86l120-1" />
  </>;
}

function Bike() {
  return <>
    <Wheel x={79} y={77} radius={23} />
    <Wheel x={220} y={77} radius={23} />
    <path d="M115 54 91 37 60 30 45 21 81 24 106 31 127 32Q140 13 162 18L177 27 186 25 178 10Q207 21 214 41L208 44 192 45 179 67 174 90 122 90 112 77 135 59Z" fill="currentColor" fillOpacity=".08" />
    <path d="M75 31 97 32 116 43 158 41 174 28M127 32l10 8M131 58l22 1-6 12 14 11 15 1M190 46l-31 3 17 5-5 11-13-4 10 13M201 31l12 8-10 1-10-9zM181 17l-11-7h-8M189 19l10-8 9 1M52 31l8 8 33 5 17 9M76 75l46-19-13 16-28 8zM89 45l21 18M115 75 77 60l-11 4 45 20M194 45l26 32M201 44l14 21M201 62Q215 44 241 59M190 27l-4 17M104 38l21 2"/>
    <circle cx="135" cy="74" r="11" /><circle cx="135" cy="74" r="6" />
  </>;
}

function Yacht() {
  return <>
    <path d="M14 72 67 71Q148 72 215 61L288 52 269 67 250 90 37 90 29 80 12 79Z" fill="currentColor" fillOpacity=".08" />
    <path d="M32 71 45 61 77 58 94 42 70 39 106 35 158 35 192 45 232 58M109 35 121 20 102 18 143 18 173 39M142 18l-7-11M132 17l-6-10h16M119 34l5-12h18l14 13M85 57l17-14 54-1 34 8 18 9zM39 89l214-3M52 67l85-2M178 63l88-18 18-1-6 10M263 47v8M241 51v7M216 55v6M33 69v-9l35-6M88 55l-18-1M118 43l-9 14M151 43l-5 14M32 75l30 2h89l-6 4H44M202 72l55-10-10 9-46 6z" />
    <path d="M62 94h168M90 98h98" opacity=".45"/>
    {[165,175,185].map(x => <circle key={x} cx={x} cy="78" r="2" />)}
  </>;
}

export function Vehicle({ type }: { type: ServiceKey }) {
  return (
    <svg aria-hidden="true" className="vehicle" viewBox="0 0 300 110" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      {type === "cars" ? <Coupe /> : type === "motorcycles" ? <Bike /> : <Yacht />}
    </svg>
  );
}
