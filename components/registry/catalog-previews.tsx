"use client";
import dynamic from "next/dynamic";
import { memo } from "react";
export const Combobox = memo(
  dynamic(() => import("@/hangry/components/combobox").then((mod) => mod.Combobox)),
);
export const MultiSelect = memo(
  dynamic(() => import("@/hangry/components/multi-select").then((mod) => mod.MultiSelect)),
);
export const DatePicker = memo(
  dynamic(() => import("@/hangry/components/date-picker").then((mod) => mod.DatePicker)),
);
export const OTPInput = memo(
  dynamic(() => import("@/hangry/components/otp-input").then((mod) => mod.OTPInput)),
);
export const ContextMenu = memo(
  dynamic(() => import("@/hangry/components/context-menu").then((mod) => mod.ContextMenu)),
);
export const DropdownMenu = memo(
  dynamic(() => import("@/hangry/components/dropdown-menu").then((mod) => mod.DropdownMenu)),
);
export const Popover = memo(
  dynamic(() => import("@/hangry/components/popover").then((mod) => mod.Popover)),
);
export const Drawer = memo(
  dynamic(() => import("@/hangry/components/drawer").then((mod) => mod.Drawer)),
);
export const HoverCard = memo(
  dynamic(() => import("@/hangry/components/hover-card").then((mod) => mod.HoverCard)),
);
export const Separator = memo(
  dynamic(() => import("@/hangry/components/separator").then((mod) => mod.Separator)),
);
export const ResizablePanels = memo(
  dynamic(() => import("@/hangry/components/resizable-panels").then((mod) => mod.ResizablePanels)),
);
export const ScrollArea = memo(
  dynamic(() => import("@/hangry/components/scroll-area").then((mod) => mod.ScrollArea)),
);
export const TreeView = memo(
  dynamic(() => import("@/hangry/components/tree-view").then((mod) => mod.TreeView)),
);
export const ColorPicker = memo(
  dynamic(() => import("@/hangry/components/color-picker").then((mod) => mod.ColorPicker)),
);
export const Timeline = memo(
  dynamic(() => import("@/hangry/components/timeline").then((mod) => mod.Timeline)),
);
export const ImageCropper = memo(
  dynamic(() => import("@/hangry/components/image-cropper").then((mod) => mod.ImageCropper)),
);
export const Spinner = memo(
  dynamic(() => import("@/hangry/components/spinner").then((mod) => mod.Spinner)),
);
export const AudioPlayer = memo(
  dynamic(() => import("@/hangry/components/audio-player").then((mod) => mod.AudioPlayer)),
);
export const DataTable = memo(
  dynamic(() => import("@/hangry/components/data-table").then((mod) => mod.DataTable)),
);
export const InteractiveCreditCard = memo(
  dynamic(() =>
    import("@/hangry/components/interactive-credit-card").then((mod) => mod.InteractiveCreditCard),
  ),
);
export const NotificationStack = memo(
  dynamic(() =>
    import("@/hangry/components/notification-stack").then((mod) => mod.NotificationStack),
  ),
);
export const MorphingSearch = memo(
  dynamic(() => import("@/hangry/components/morphing-search").then((mod) => mod.MorphingSearch)),
);
export const DynamicIsland = memo(
  dynamic(() => import("@/hangry/components/dynamic-island").then((mod) => mod.DynamicIsland)),
);
export const MagneticDock = memo(
  dynamic(() => import("@/hangry/components/magnetic-dock").then((mod) => mod.MagneticDock)),
);
export const LiquidGlassControls = memo(
  dynamic(() =>
    import("@/hangry/components/liquid-glass-controls").then((mod) => mod.LiquidGlassControls),
  ),
);
export const InteractiveGlobe = memo(
  dynamic(() =>
    import("@/hangry/components/interactive-globe").then((mod) => mod.InteractiveGlobe),
  ),
);
