"use client";
import { memo } from "react";
import { Button } from "./button";
import { useRef, useState } from "react";

type InteractiveGlobeProps = Readonly<{
  cities: readonly { name: string; lat: number; lon: number }[];
}>;
export const InteractiveGlobe = memo(function InteractiveGlobe({ cities }: InteractiveGlobeProps) {
  const [angle, setAngle] = useState(0);
  const drag = useRef(0);
  const rad = Math.PI / 180;
  return (
    <div className="grid justify-items-center gap-3">
      <button
        type="button"
        className="size-56 cursor-grab touch-pan-y rounded-full border border-border bg-radial-[at_35%_30%] from-primary/25 to-background focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing"
        aria-label="Rotate globe"
        onClick={(e) => {
          if (e.detail === 0) setAngle(angle + 30);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            setAngle(angle + (e.key === "ArrowLeft" ? -10 : 10));
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            const delta = e.clientX - drag.current;
            drag.current = e.clientX;
            setAngle((a) => a - delta);
          }
        }}
      >
        <svg viewBox="-105 -105 210 210" className="size-full" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth=".6" opacity=".45">
            <circle r="100" />
            {[-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map((lat) => (
              <path
                key={lat}
                d={`M${-100 * Math.cos(lat * rad)} ${100 * Math.sin(lat * rad)} h${200 * Math.cos(lat * rad)}`}
              />
            ))}
            {Array.from({ length: 24 }, (_, i) => i * 15)
              .filter((lon) => Math.cos((lon - angle) * rad) >= 0)
              .map((lon) => (
                <path
                  key={lon}
                  d={`M0 -100 A${Math.abs(100 * Math.sin((lon - angle) * rad))} 100 0 0 ${Math.sin((lon - angle) * rad) > 0 ? 1 : 0} 0 100`}
                />
              ))}
          </g>
          {cities.map((city) => {
            const a = (city.lon - angle) * rad;
            return Math.cos(a) >= 0 ? (
              <circle
                key={city.name}
                cx={100 * Math.cos(city.lat * rad) * Math.sin(a)}
                cy={-100 * Math.sin(city.lat * rad)}
                r={4}
                fill="currentColor"
              >
                <title>{city.name}</title>
              </circle>
            ) : null;
          })}
        </svg>
      </button>
      <div className="flex flex-wrap justify-center gap-1">
        {cities.map((city) => (
          <Button
            key={city.name}
            variant="outline"
            size="compact"
            onClick={() => setAngle(city.lon)}
          >
            {city.name}
          </Button>
        ))}
      </div>
      <output className="typography-caption">
        {Math.round((((angle % 360) + 540) % 360) - 180)}° longitude
      </output>
    </div>
  );
});
