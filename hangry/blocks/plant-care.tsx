"use client";
import { memo, useState, useId } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import { Switch } from "@/hangry/components/switch";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Leaf, Sprout, Flower2 } from "lucide-react";
const seed = [
  { name: "Monstera", period: 7, days: 8, Icon: Leaf },
  { name: "Basil", period: 2, days: 2, Icon: Sprout },
  { name: "Orchid", period: 10, days: 4, Icon: Flower2 },
].map((x) => ({ ...x, initial: x.days }));
function status(days: number, period: number) {
  if (!days) return "Watered today";
  if (days >= period) return "Due today";
  return "In " + (period - days) + " days";
}
export const PlantCare = memo(function PlantCare() {
  const [plants, setPlants] = useState(seed);
  const [due, setDue] = useState(false);
  const reduced = useReducedMotion();
  const visible = plants.filter((x) => !due || x.days >= x.period);
  const id = useId();
  return (
    <Card className="@container w-full max-w-lg">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Plant Care</h2>
        <label className="flex flex-wrap items-center justify-between gap-3" htmlFor={id}>
          Needs water
          <Switch id={id} checked={due} onChange={() => setDue(!due)} />
        </label>
        {visible.map((plant) => (
          <motion.div
            layout={!reduced}
            className="flex flex-wrap items-center justify-between gap-3 border-t py-3"
            key={plant.name}
          >
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-emerald-100 text-emerald-800">
                <plant.Icon size={24} />
              </span>
              <div>
                <strong>{plant.name}</strong>
                <p className="typography-caption">{status(plant.days, plant.period)}</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="compact"
              onClick={() =>
                setPlants(
                  plants.map((x) => (x === plant ? { ...x, days: x.days ? 0 : x.initial } : x)),
                )
              }
            >
              {plant.days ? "Watered" : "Undo"}
            </Button>
          </motion.div>
        ))}
        {!visible.length && <output>All caught up</output>}
      </div>
    </Card>
  );
});
