"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Sun, CloudRain, CloudSun, Cloud } from "lucide-react";
const icons = { Clear: Sun, Rain: CloudRain, Bright: CloudSun, Cloudy: Cloud };
type Hour = { time: string; celsius: number; sky: keyof typeof icons; rain: number };
const sample: Hour[] = [
  { time: "09:00", celsius: 14, sky: "Bright", rain: 10 },
  { time: "11:00", celsius: 17, sky: "Clear", rain: 0 },
  { time: "13:00", celsius: 18, sky: "Cloudy", rain: 25 },
  { time: "15:00", celsius: 15, sky: "Rain", rain: 80 },
  { time: "17:00", celsius: 13, sky: "Cloudy", rain: 30 },
];
export const WeatherOutlook = memo(function WeatherOutlook({
  city = "London",
  forecast = sample,
}: Readonly<{ city?: string; forecast?: Hour[] }>) {
  const [index, setIndex] = useState(0);
  const [fahrenheit, setFahrenheit] = useState(false);
  const selected = forecast[index] ?? forecast[0];
  const reduced = useReducedMotion();
  if (!selected) return <output>Forecast unavailable</output>;
  const temp = (value: number) => Math.round(fahrenheit ? value * 1.8 + 32 : value) + "°";
  const Icon = icons[selected.sky];
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Weather Outlook</h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>
            {city} · {selected.time}
          </span>
          <Button variant="outline" size="compact" onClick={() => setFahrenheit(!fahrenheit)}>
            {fahrenheit ? "°F" : "°C"}
          </Button>
        </div>
        <motion.div
          key={selected.time}
          initial={reduced ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sky-100 p-5 text-sky-950 dark:bg-sky-950 dark:text-sky-100"
        >
          <div>
            <strong className="text-6xl tracking-tighter">{temp(selected.celsius)}</strong>
            <div className="mt-3 text-sm">
              {selected.sky} · {selected.rain}% rain
            </div>
          </div>
          <Icon size={72} strokeWidth={1.3} />
        </motion.div>
        <div className="flex flex-wrap gap-1">
          {forecast.map((hour, i) => {
            const WeatherIcon = icons[hour.sky];
            return (
              <button
                key={hour.time}
                type="button"
                aria-pressed={selected === hour}
                className="grid flex-1 justify-items-center gap-3 rounded-xl px-2 py-3 text-sm aria-pressed:bg-muted"
                onClick={() => setIndex(i)}
              >
                {hour.time}
                <WeatherIcon size={19} />
                <strong>{temp(hour.celsius)}</strong>
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
});
