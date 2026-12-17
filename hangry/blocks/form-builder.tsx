"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Select } from "@/hangry/components/select";
import { CopyButton } from "@/hangry/components/copy-button";
import { ArrowDown, ArrowUp, X } from "lucide-react";
const seed = [
  { label: "Name", type: "text", id: "name" },
  { label: "Email", type: "email", id: "email" },
];
export const FormBuilder = memo(function FormBuilder({
  initial = seed,
  onChange,
}: Readonly<{ initial?: typeof seed; onChange?: (fields: typeof seed) => void }>) {
  const [fields, setFields] = useState(initial);
  const [type, setType] = useState("text");
  function update(next: typeof seed) {
    setFields(next);
    onChange?.(next);
  }
  function reorder(id: string, to: number) {
    const from = fields.findIndex((f) => f.id === id);
    if (from < 0 || to < 0 || to >= fields.length) return;
    const next = [...fields];
    next.splice(to, 0, ...next.splice(from, 1));
    update(next);
  }
  return (
    <section className="@container w-full">
      <div className="grid gap-5 @2xl:grid-cols-2">
        <Card className="max-w-none">
          <h2 className="typography-section-title">Fields</h2>
          <form
            className="grid min-w-0 gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const label = String(new FormData(e.currentTarget).get("label")).trim();
              if (!label) return;
              update([...fields, { label, type, id: crypto.randomUUID() }]);
              e.currentTarget.reset();
            }}
          >
            <Input required name="label" aria-label="Field label" placeholder="Field label" />
            <Select
              label="Type"
              value={type}
              options={["text", "email", "number"].map((value) => ({ label: value, value }))}
              onValueChange={(v) => {
                if (v) setType(v);
              }}
            />
            <Button type="submit">Add field</Button>
          </form>
          {fields.map((f, i) => (
            <div
              key={f.id}
              draggable
              onDragStartCapture={(e) => e.dataTransfer.setData("application/x-field", f.id)}
              onDragOverCapture={(e) => e.preventDefault()}
              onDropCapture={(e) => {
                e.preventDefault();
                reorder(e.dataTransfer.getData("application/x-field"), i);
              }}
              className="flex cursor-grab flex-wrap items-center justify-between gap-3 text-sm"
            >
              <span className="wrap-anywhere">{f.label}</span>
              <div>
                {[
                  [-1, "Up"],
                  [1, "Down"],
                ].map(([n, label]) => (
                  <Button
                    key={label}
                    variant="ghost"
                    size="compact"
                    aria-label={label + " " + f.label}
                    disabled={!fields[i + Number(n)]}
                    onClick={() => reorder(f.id, i + Number(n))}
                  >
                    {n === 1 ? <ArrowDown size={14} /> : <ArrowUp size={14} />}
                  </Button>
                ))}
                <Button
                  size="compact"
                  variant="ghost"
                  aria-label={"Remove " + f.label}
                  onClick={() => update(fields.filter((x) => x !== f))}
                >
                  <X size={14} />
                </Button>
              </div>
            </div>
          ))}
        </Card>
        <Card className="max-w-none">
          <h2 className="typography-section-title">Preview</h2>
          {fields.map((f) => (
            <div className="grid min-w-0 gap-3" key={f.id}>
              <span className="text-sm wrap-anywhere">{f.label}</span>
              <Input aria-label={f.label} type={f.type} />
            </div>
          ))}
          <CopyButton text={JSON.stringify(fields, null, 2)} label="Copy JSON" />
        </Card>
      </div>
    </section>
  );
});
