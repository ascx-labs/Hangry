"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";

export const EnvironmentVariables = memo(function EnvironmentVariables() {
  const [entries, setEntries] = useState([
    { id: "a", name: "REGION", value: "eu-west", visible: false },
    { id: "b", name: "STAGE", value: "preview", visible: false },
  ]);
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">Environment Variables</h2>
        <p className="typography-body">Local demo only. Never enter real secrets.</p>
        {entries.map((x, i) => (
          <div className="grid min-w-0 gap-3 border-t pt-3" key={x.id}>
            <Input
              aria-label={"Name " + (i + 1)}
              placeholder="KEY"
              value={x.name}
              onChange={(e) =>
                setEntries(entries.map((y) => (x === y ? { ...y, name: e.target.value } : y)))
              }
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Input
                className="min-w-0 flex-1"
                autoComplete="off"
                aria-label={"Value " + (i + 1)}
                type={x.visible ? "text" : "password"}
                value={x.value}
                onChange={(e) =>
                  setEntries(entries.map((y) => (x === y ? { ...y, value: e.target.value } : y)))
                }
              />
              <Button
                variant="secondary"
                onClick={() =>
                  setEntries(entries.map((y) => (x === y ? { ...y, visible: !y.visible } : y)))
                }
              >
                {x.visible ? "Hide" : "Show"}
              </Button>
              <Button variant="ghost" onClick={() => setEntries(entries.filter((y) => x !== y))}>
                Remove
              </Button>
            </div>
          </div>
        ))}
        <Button
          onClick={() =>
            setEntries([
              ...entries,
              { id: crypto.randomUUID(), name: "", value: "", visible: false },
            ])
          }
        >
          Add variable
        </Button>
      </div>
    </Card>
  );
});
