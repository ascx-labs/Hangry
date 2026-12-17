"use client";

import { memo, useCallback, useRef } from "react";
import * as motion from "motion/react-client";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { Command, type CommandItem, type CommandProps } from "@/hangry/components/command";

interface CommandDialogProps {
  id: string;
  open: boolean;
  layoutId?: string;
  onClose: () => void;
  onClosed?: () => void;
  items?: NonNullable<CommandProps["items"]>;
  onSelect?: NonNullable<CommandProps["onSelect"]>;
}

export const CommandDialog = memo(function CommandDialog({
  id,
  open,
  layoutId,
  onClose,
  onClosed,
  items,
  onSelect,
}: CommandDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pendingSelection = useRef<CommandItem | null>(null);
  const reducedMotion = useReducedMotion();

  const attachDialog = useCallback(
    (dialog: HTMLDialogElement | null) => {
      dialogRef.current = dialog;
      if (!open || !dialog) return;
      if (!dialog.open) dialog.showModal();
      dialog.querySelector<HTMLInputElement>("input")?.focus();
    },
    [open],
  );
  const exit = layoutId ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.97, filter: "blur(4px)" };
  return (
    <dialog
      ref={attachDialog}
      id={id}
      aria-label="Command menu"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        onClose();
        onClosed?.();
        const item = pendingSelection.current;
        pendingSelection.current = null;
        if (item) onSelect?.(item);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-foreground outline-none backdrop:bg-scrim/60"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close command menu"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-transparent outline-none"
      />
      <div className="pointer-events-none relative flex size-full items-center justify-center p-4">
        <AnimatePresence
          onExitComplete={() => {
            if (!open) dialogRef.current?.close();
          }}
        >
          {open ? (
            <motion.div
              key="command-panel"
              layoutId={reducedMotion ? undefined : layoutId}
              className="pointer-events-auto max-h-[calc(100dvh-2rem)] w-full max-w-xl scrollbar-none overflow-y-auto [&::-webkit-scrollbar]:hidden"
              initial={
                reducedMotion || layoutId
                  ? false
                  : { opacity: 0, y: 24, scale: 0.95, filter: "blur(4px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={reducedMotion ? { opacity: 0 } : exit}
              transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <Command
                items={items}
                onSelect={(item) => {
                  pendingSelection.current = item;
                  onClose();
                }}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </dialog>
  );
});
