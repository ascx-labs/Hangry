"use client";

import { createContext, memo, useContext, useMemo, useState, type ReactNode } from "react";
import { Select } from "@/hangry/components/select";

const SpeedContext = createContext<{ rate: number; change: (speed: number) => void }>({
  rate: 1,
  change: () => {},
});
export const SoundProvider = memo(function SoundProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [rate, setRate] = useState(1);
  const value = useMemo(() => ({ rate, change: setRate }), [rate]);
  return <SpeedContext.Provider value={value}>{children}</SpeedContext.Provider>;
});
export const useSpeed = () => useContext(SpeedContext).rate;

const speeds = [
  { value: "0.8", label: "Subtle" },
  { value: "1", label: "Normal" },
  { value: "1.25", label: "Exaggerated" },
];

export const SpeedSelect = memo(function SpeedSelect() {
  const { rate, change } = useContext(SpeedContext);
  return (
    <Select
      label="Playback speed"
      className="w-40 **:data-[slot=select-label]:sr-only"
      value={String(rate)}
      options={speeds}
      onValueChange={(value) => change(Number(value))}
    />
  );
});
