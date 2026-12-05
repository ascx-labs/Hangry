"use client";

import { memo, useState, type ReactNode } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/hangry/components/tabs";

type Period = "monthly" | "yearly";
const periods = ["monthly", "yearly"] as const;

export const BillingTabs = memo(function BillingTabs({
  defaultBilling,
  children,
}: {
  defaultBilling: Period;
  children: (period: Period) => ReactNode;
}) {
  const [selected, select] = useState(defaultBilling);
  const reduced = useReducedMotion();
  return (
    <Tabs
      value={selected}
      onValueChange={(value) => select(value === "monthly" ? "monthly" : "yearly")}
      className="gap-6"
    >
      <TabsList aria-label="Billing period" className="relative isolate mx-auto">
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0.5 left-0.5 w-20 rounded-md bg-secondary/15 dark:bg-[#282727]"
          initial={false}
          animate={{ x: selected === "monthly" ? "0%" : "100%" }}
          transition={{ duration: reduced ? 0 : 0.22, ease: "easeOut" }}
        />
        {periods.map((period) => (
          <TabsTrigger key={period} value={period} className="w-20 data-active:bg-transparent!">
            {period === "monthly" ? "Monthly" : "Yearly"}
          </TabsTrigger>
        ))}
      </TabsList>
      {periods.map((period) => (
        <TabsContent key={period} value={period} className="text-foreground!">
          <motion.div
            className="space-y-6"
            initial={false}
            animate={{ opacity: reduced || selected === period ? 1 : 0.55 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            {children(period)}
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  );
});
