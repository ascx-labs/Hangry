"use client";
import { memo, useId, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Switch } from "@/hangry/components/switch";
import { Slider } from "@/hangry/components/slider";
import { ColorPicker } from "@/hangry/components/color-picker";

export const VisualThemeBuilder = memo(function VisualThemeBuilder() {
  const id = useId();
  const [color, setColor] = useState("#6366f1");
  const [radius, setRadius] = useState(16);
  const [serif, setSerif] = useState(false);
  const [shadow, setShadow] = useState(true);
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Visual Theme Builder</h2>
        <div className="@container">
          <div className="grid gap-5 @lg:grid-cols-2">
            <ColorPicker label="Accent" defaultValue="#6366f1" onValueChange={setColor} />
            <div className="grid min-w-0 content-center gap-3">
              <Card
                className="overflow-hidden"
                style={{
                  borderRadius: radius,
                  fontFamily: serif ? "serif" : "inherit",
                  boxShadow: shadow ? "0 8px 20px #0002" : "none",
                }}
              >
                <div className="h-16" style={{ backgroundColor: color, borderRadius: radius }} />
                <h3 className="typography-subsection-title">Field notes</h3>
                <p className="typography-body">A collection of studies.</p>
              </Card>
              <Slider
                label="Radius"
                min={0}
                max={36}
                value={radius}
                onValueChange={(v) => setRadius(v)}
              />
              <label
                htmlFor={id + "serif"}
                className="flex flex-wrap items-center justify-between gap-3"
              >
                Serif
                <Switch id={id + "serif"} checked={serif} onChange={() => setSerif(!serif)} />
              </label>
              <label
                htmlFor={id + "shadow"}
                className="flex flex-wrap items-center justify-between gap-3"
              >
                Shadow
                <Switch id={id + "shadow"} checked={shadow} onChange={() => setShadow(!shadow)} />
              </label>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
});
