"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/content";
import { countryPaths } from "./europe-paths";

type CountryKey = keyof typeof countryPaths;
const countryKeys = Object.keys(countryPaths) as CountryKey[];

type Point = { x: number; y: number };
type MapContent = Dictionary["map"];
type DirectionLink = { label: string; href: string };

const cityGeo: Record<string, { country: CountryKey; lon: number; lat: number }> = {
  berlin: { country: "germany", lon: 13.405, lat: 52.52 },
  munich: { country: "germany", lon: 11.575, lat: 48.137 },
  paris: { country: "france", lon: 2.3522, lat: 48.8566 },
  lyon: { country: "france", lon: 4.8357, lat: 45.764 },
  madrid: { country: "spain", lon: -3.7038, lat: 40.4168 },
  barcelona: { country: "spain", lon: 2.1686, lat: 41.3874 },
  rome: { country: "italy", lon: 12.4964, lat: 41.9028 },
  milan: { country: "italy", lon: 9.19, lat: 45.4642 },
};

// Same projection as scripts/map.mjs and scripts/geo.mjs.
const project = (lon: number, lat: number): Point => ({
  x: 400 + (lon - 11) * 14,
  y: 306 + (50 - lat) * 21,
});
const origin = project(23.1688, 53.1325);
const cityPoints: Record<string, Point> = Object.fromEntries(
  Object.entries(cityGeo).map(([key, city]) => [key, project(city.lon, city.lat)]),
);

function routeTo(city: string) {
  const target = cityPoints[city];
  if (!target) return null;
  const dx = target.x - origin.x;
  const dy = target.y - origin.y;
  const controlX = (origin.x + target.x) / 2 - dy * 0.18;
  const controlY = (origin.y + target.y) / 2 + dx * 0.18;
  const n = (value: number) => value.toFixed(1);
  return `M${n(origin.x)} ${n(origin.y)} Q${n(controlX)} ${n(controlY)} ${n(target.x)} ${n(target.y)}`;
}

export function Europe({ content, links }: { content: MapContent; links?: Partial<Record<CountryKey, DirectionLink[]>> }) {
  const [selectedCountry, setSelectedCountry] = useState<CountryKey | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [hovered, setHovered] = useState<CountryKey | null>(null);

  const selectCountry = (country: CountryKey) => {
    setSelectedCountry(country);
    setSelectedCity(content.countries[country].cities[0]?.key ?? null);
  };
  const selectCity = (country: CountryKey, city: string) => {
    setSelectedCountry(country);
    setSelectedCity(city);
  };

  const activeCity = selectedCity ?? (selectedCountry ? content.countries[selectedCountry].cities[0]?.key : null);
  const activeRoute = activeCity ? routeTo(activeCity) : null;
  const highlighted = hovered ?? selectedCountry;

  return (
    <div className="europe-wrap" data-reveal="map">
      <div className="europe" role="group" aria-label={content.label}>
        <Image unoptimized src="/images/europa.webp" width={1640} height={1320} alt="" />
        <svg viewBox="0 0 820 660" fill="none">
          <g className="map-countries">
            {countryKeys.map(key => {
              const country = content.countries[key];
              return (
                <g key={key} className="country" role="button" tabIndex={0}
                  aria-label={country.name} aria-pressed={selectedCountry === key}
                  onClick={() => selectCountry(key)}
                  onKeyDown={event => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      selectCountry(key);
                    }
                  }}
                  onMouseEnter={() => setHovered(key)}
                  onMouseLeave={() => setHovered(current => current === key ? null : current)}
                  onFocus={() => setHovered(key)}
                  onBlur={() => setHovered(current => current === key ? null : current)}>
                  <title>{country.name}</title>
                  <path d={countryPaths[key]} fillRule="evenodd" />
                </g>
              );
            })}
          </g>
          <g className="map-routes" aria-hidden="true">
            {countryKeys.map(key => {
              const primary = content.countries[key].cities[0];
              const path = primary ? routeTo(primary.key) : null;
              if (!primary || !path) return null;
              return (
                <g key={key}>
                  <path className={`route route-base${highlighted === key ? " glow" : ""}`}
                    d={path} pathLength={1} />
                  <circle className="route-dot" r="2.8" style={{ offsetPath: `path("${path}")` }} />
                </g>
              );
            })}
            {selectedCountry && activeCity && activeRoute && (
              <g key={activeCity}>
                <path className="route route-active" d={activeRoute} pathLength={1} />
                <circle className="route-dot active" r="3.4" style={{ offsetPath: `path("${activeRoute}")` }} />
              </g>
            )}
          </g>
          <g className="map-cities">
            {countryKeys.flatMap(countryKey =>
              content.countries[countryKey].cities.flatMap(city => {
                const point = cityPoints[city.key];
                if (!point) return [];
                return (
                  <g key={city.key} className="city" role="button" tabIndex={0}
                    transform={`translate(${point.x} ${point.y})`}
                    aria-label={`${city.name}, ${content.countries[countryKey].name}`}
                    aria-pressed={selectedCity === city.key}
                    onClick={() => selectCity(countryKey, city.key)}
                    onKeyDown={event => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        selectCity(countryKey, city.key);
                      }
                    }}>
                    <circle className="city-hit" r={13} />
                    <circle className="city-ring" r={5.5} />
                    <circle className="city-dot" r={2.3} />
                    <text x={10} y={4}>{city.name}</text>
                  </g>
                );
              })
            )}
          </g>
          <g className="map-origin" aria-hidden="true">
            <circle cx={origin.x} cy={origin.y} r="26" className="beacon" stroke="currentColor" />
            <circle cx={origin.x} cy={origin.y} r="15" fill="currentColor" fillOpacity=".35" />
            <circle cx={origin.x} cy={origin.y} r="7" fill="white" stroke="currentColor" strokeWidth="3" />
            <text x={origin.x + 24} y={origin.y - 13} fill="white">{content.origin}</text>
          </g>
        </svg>
      </div>

      <div className="europe-info">
        <div aria-live="polite">
          {selectedCountry ? (
            <>
              <h3>{content.countries[selectedCountry].name}</h3>
              <p>{content.countries[selectedCountry].description}</p>
            </>
          ) : (
            <p className="europe-hint">{content.hint}</p>
          )}
        </div>
        {selectedCountry && links?.[selectedCountry] && (
          <div className="europe-routes" role="group" aria-label={content.directions}>
            {links[selectedCountry].map(link => (
              <a key={link.href} href={link.href}>{link.label}<ArrowUpRight size={14} /></a>
            ))}
          </div>
        )}
        {selectedCountry && (
          <div className="europe-cities" role="group" aria-label={content.cities}>
            {content.countries[selectedCountry].cities.map(city => (
              <button key={city.key} type="button" aria-pressed={selectedCity === city.key}
                onClick={() => selectCity(selectedCountry, city.key)}>{city.name}</button>
            ))}
          </div>
        )}
        <div className="europe-choices" role="group" aria-label={content.directions}>
          {countryKeys.map(key => (
            <button key={key} type="button" aria-pressed={selectedCountry === key}
              onClick={() => selectCountry(key)}>{content.countries[key].name}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
