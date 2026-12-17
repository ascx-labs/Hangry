"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Button } from "@/hangry/components/button";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Mic, Headphones, Radio, Monitor } from "lucide-react";
const inputs = [
  { name: "Mic", Icon: Mic },
  { name: "Monitor", Icon: Monitor },
  { name: "Headset", Icon: Headphones },
  { name: "Broadcast", Icon: Radio },
];
export const TactileSwitchBank = memo(function TactileSwitchBank({
  onChange,
}: Readonly<{ onChange?: (enabled: boolean[]) => void }>) {
  const [values, setValues] = useState([true, false, true, false]);
  const reduced = useReducedMotion();
  function update(next: boolean[]) {
    setValues(next);
    onChange?.(next);
  }
  return (
    <Card className="@container w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Tactile Switch Bank</h2>
        <div className="grid grid-cols-2 gap-3 @md:grid-cols-4">
          {inputs.map(({ name, Icon }, i) => (
            <button
              key={name}
              type="button"
              role="switch"
              aria-checked={values[i]}
              onClick={() => update(values.map((v, j) => (i === j ? !v : v)))}
              className="grid justify-items-center gap-4 rounded-xl border bg-muted px-2 py-5 text-sm font-medium"
            >
              <Icon size={18} />
              <span className="relative h-20 w-12 rounded-2xl border border-black/40 bg-zinc-900 shadow-inner">
                <motion.span
                  animate={{ y: values[i] ? 0 : 30 }}
                  transition={
                    reduced ? { duration: 0 } : { type: "spring", stiffness: 530, damping: 32 }
                  }
                  className="absolute top-1 left-1 grid h-10 w-9 place-items-center rounded-xl border border-white/30 bg-linear-to-b from-zinc-400 to-zinc-600 shadow-lg"
                >
                  <span
                    className={
                      "h-1 w-4 rounded-full " + (values[i] ? "bg-lime-300" : "bg-zinc-800")
                    }
                  />
                </motion.span>
              </span>
              {name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <output className="typography-caption">
            {values.filter(Boolean).length} of 4 enabled
          </output>
          <Button variant="outline" onClick={() => update(values.map(() => false))}>
            All off
          </Button>
        </div>
      </div>
    </Card>
  );
});
