"use client";
import { memo, useState } from "react";

import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";
import { Button } from "@/hangry/components/button";
import { Textarea } from "@/hangry/components/textarea";

export const APIPlayground = memo(function APIPlayground({
  request,
}: Readonly<{ request?: (method: string, path: string, data: unknown) => Promise<unknown> }>) {
  const [method, setMethod] = useState("GET");
  const [path, setPath] = useState("/projects");
  const [body, setBody] = useState('{"name":"North"}');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("Ready");
  return (
    <Card className="w-full max-w-2xl">
      <div className="grid min-w-0 gap-3">
        <h2 className="typography-section-title">API Playground</h2>
        <form
          className="grid min-w-0 gap-3"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            try {
              const data = method === "GET" ? undefined : JSON.parse(body);
              let response: unknown;
              if (request) response = await request(method, path, data);
              else if (path !== "/projects") response = { status: 404 };
              else if (method === "GET") response = { status: 200, projects: ["Atlas", "Studio"] };
              else response = { status: 201, project: data };
              setResult(JSON.stringify(response, null, 2) ?? "Empty response");
            } catch (error) {
              setResult(String(error));
            } finally {
              setBusy(false);
            }
          }}
        >
          <div className="flex flex-wrap gap-2">
            {["GET", "POST"].map((m) => (
              <Button
                key={m}
                variant={method === m ? "secondary" : "ghost"}
                aria-pressed={method === m}
                onClick={() => setMethod(m)}
              >
                {m}
              </Button>
            ))}
          </div>
          <Input
            aria-label="Endpoint"
            required
            value={path}
            onChange={(e) => setPath(e.target.value)}
          />
          {method === "POST" && (
            <Textarea
              aria-label="JSON body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          )}
          <Button type="submit" disabled={busy}>
            {busy ? "Sending…" : "Send request"}
          </Button>
        </form>
        <pre aria-live="polite" className="max-h-56 overflow-auto rounded-xl bg-muted p-4 text-sm">
          {result}
        </pre>
      </div>
    </Card>
  );
});
