import { cn } from "@/lib/cn";
import React from "react";

export default function Container({
  children,
  className,
}: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <section className={cn("mx-auto flex w-full max-w-7xl flex-col px-6 md:px-10", className)}>
      {children}
    </section>
  );
}
