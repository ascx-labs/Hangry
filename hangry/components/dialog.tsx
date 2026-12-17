"use client";

import { memo, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "./button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "./card";

type DialogProps = Readonly<{
  triggerLabel: string;
  title: string;
  description?: string;
  children?: ReactNode;
  onClose?: (value: string) => void;
}>;

export const Dialog = memo(function Dialog({
  triggerLabel,
  title,
  description,
  children,
  onClose,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  function open() {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    dialog.returnValue = "";
    dialog.showModal();
  }

  return (
    <>
      <Button aria-haspopup="dialog" aria-controls={id} onClick={open}>
        {triggerLabel}
      </Button>
      <dialog
        ref={ref}
        id={id}
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        onClose={(event) => onClose?.(event.currentTarget.returnValue)}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(28rem,calc(100%-2rem))] overflow-auto rounded-lg bg-transparent p-0 text-foreground backdrop:bg-foreground/30 backdrop:backdrop-blur-xs"
      >
        <Card className="max-w-none">
          <CardHeader>
            <CardTitle id={`${id}-title`}>{title}</CardTitle>
            <CardAction>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Close dialog"
                onClick={() => ref.current?.close()}
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </CardAction>
            {description ? (
              <CardDescription id={`${id}-description`}>{description}</CardDescription>
            ) : null}
          </CardHeader>
          {children}
        </Card>
      </dialog>
    </>
  );
});
