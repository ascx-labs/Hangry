"use client";

import { memo, type ReactNode } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion, type HTMLMotionProps } from "motion/react";
import {
  CircleCheck,
  CircleDashed,
  CircleX,
  Clock3,
  SearchCheck,
  Send,
  TriangleAlert,
} from "lucide-react";

interface BadgeProps extends Omit<HTMLMotionProps<"span">, "children"> {
  children?: ReactNode;
  variant?:
    | "pending"
    | "in-progress"
    | "submitted"
    | "in-review"
    | "success"
    | "failed"
    | "expired"
    | "neutral"
    | "info"
    | "warning"
    | "error"
    | "blue"
    | "purple"
    | "pink"
    | "teal"
    | "orange";
}

const statuses = {
  pending: { label: "Pending", icon: TriangleAlert },
  "in-progress": { label: "In progress", icon: CircleDashed },
  submitted: { label: "Submitted", icon: Send },
  "in-review": { label: "In review", icon: SearchCheck },
  success: { label: "Success", icon: CircleCheck },
  failed: { label: "Failed", icon: CircleX },
  expired: { label: "Expired", icon: Clock3 },
};

const styles = {
  pending: "bg-tone-orange/10 text-tone-orange",
  "in-progress": "bg-info/10 text-info",
  submitted: "bg-tone-violet/10 text-tone-violet",
  "in-review": "bg-tone-yellow/10 text-tone-yellow",
  success: "bg-success/10 text-success",
  failed: "bg-destructive/10 text-destructive",
  expired: "bg-muted text-foreground",
  neutral: "bg-muted text-foreground",
  info: "bg-info/10 text-info",
  warning: "bg-warning/10 text-warning",
  error: "bg-destructive/10 text-destructive",
  blue: "bg-tone-blue/10 text-tone-blue",
  purple: "bg-tone-purple/10 text-tone-purple",
  pink: "bg-tone-pink/10 text-tone-pink",
  teal: "bg-tone-teal/10 text-tone-teal",
  orange: "bg-tone-orange/10 text-tone-orange",
};

export const Badge = memo(function Badge({
  children,
  variant = "success",
  className = "",
  ...props
}: BadgeProps = {}) {
  const status = variant in statuses ? statuses[variant as keyof typeof statuses] : undefined;
  const Icon = status?.icon;
  const reducedMotion = useReducedMotion();

  return (
    <motion.span
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      whileHover={reducedMotion ? undefined : { y: -2, scale: 1.03 }}
      transition={{ duration: reducedMotion ? 0 : 0.35, ease: "easeOut" }}
      className={`inline-flex items-center gap-2 rounded-lg surface-raised px-3 py-2 typography-label surface-status ${styles[variant]} ${className}`}
      {...props}
    >
      {Icon ? <Icon aria-hidden="true" className="size-[1.15em] shrink-0" strokeWidth={2.25} /> : null}
      {children ?? status?.label ?? "New release"}
    </motion.span>
  );
});
