"use client";

import { memo, useId, useRef, useState } from "react";
import { Button } from "@/hangry/components/button";
import { Dialog } from "@/hangry/components/dialog";
import { Input } from "@/hangry/components/input";

export const DialogDemo = memo(function DialogDemo() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("Design library");
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-4">
      <output className="max-w-full text-center typography-section-title wrap-anywhere">
        {name}
      </output>
      <Dialog
        triggerLabel="Rename project"
        title="Rename project"
        onClose={() => form.current?.reset()}
        description="Choose a name your team will recognize."
      >
        <form
          ref={form}
          method="dialog"
          className="grid gap-5 text-left"
          onSubmit={(event) => {
            const next = new FormData(event.currentTarget).get("name");
            if (typeof next === "string" && next.trim()) setName(next.trim());
          }}
        >
          <label htmlFor={id} className="grid gap-2 typography-label">
            Project name
            <Input
              id={id}
              key={name}
              name="name"
              required
              pattern=".*\S.*"
              maxLength={60}
              defaultValue={name}
            />
          </label>
          <Button type="submit" className="justify-self-end">
            Save changes
          </Button>
        </form>
      </Dialog>
    </div>
  );
});
