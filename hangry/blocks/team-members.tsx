"use client";
import { memo, useState } from "react";
import { Trash2 } from "lucide-react";
import { Select } from "@/hangry/components/select";
import { Button } from "@/hangry/components/button";
import { Card } from "@/hangry/components/card";
import { Input } from "@/hangry/components/input";

const initial = [
  { email: "mira@example.com", role: "Admin" },
  { email: "jo@example.com", role: "Editor" },
  { email: "sam@example.com", role: "Viewer" },
];
export const TeamMembers = memo(function TeamMembers({
  members = initial,
  onChange,
}: {
  members?: typeof initial;
  onChange?: (next: typeof initial) => void;
}) {
  const [rows, setRows] = useState(members);
  const [query, setQuery] = useState("");
  const [remove, setRemove] = useState("");
  const [notice, setNotice] = useState("");
  function update(next: typeof initial) {
    setRows(next);
    onChange?.(next);
    setNotice("");
    setRemove("");
  }
  const filtered = rows.filter((r) => r.email.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <Card className="mx-auto max-w-2xl">
      <h2 className="typography-section-title">Team members</h2>
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const email = String(new FormData(e.currentTarget).get("email")).toLowerCase();
          if (rows.some((r) => r.email.toLowerCase() === email)) {
            setNotice("Already on the team.");
            return;
          }
          update([...rows, { email, role: "Viewer" }]);
          setQuery("");
          setNotice("Added as viewer.");
          e.currentTarget.reset();
        }}
      >
        <Input
          className="flex-1 basis-44"
          type="email"
          name="email"
          aria-label="New member email"
          placeholder="name@example.com"
          required
        />
        <Button type="submit">Add member</Button>
      </form>
      {Boolean(notice) && <output className="typography-caption">{notice}</output>}
      <Input
        aria-label="Search members"
        placeholder="Search members"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filtered.map((row) => (
          <li
            key={row.email}
            className="flex flex-wrap items-center gap-2 border-t border-border py-3"
          >
            <span className="min-w-0 flex-1 basis-40 text-sm wrap-anywhere">{row.email}</span>
            {remove === row.email ? (
              <>
                <Button size="compact" variant="ghost" onClick={() => setRemove("")}>
                  Cancel
                </Button>
                <Button
                  size="compact"
                  variant="destructive"
                  onClick={() => update(rows.filter((r) => r !== row))}
                >
                  Confirm removal
                </Button>
              </>
            ) : (
              <>
                <div className="w-32 **:data-[slot=select-label]:sr-only">
                  <Select
                    label={"Role for " + row.email}
                    value={row.role}
                    options={["Admin", "Editor", "Viewer"].map((value) => ({
                      label: value,
                      value,
                    }))}
                    onValueChange={(role) => {
                      if (role) update(rows.map((r) => (r === row ? { ...r, role } : r)));
                    }}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={"Remove " + row.email}
                  onClick={() => setRemove(row.email)}
                >
                  <Trash2 size={16} />
                </Button>
              </>
            )}
          </li>
        ))}
      </ul>
      {!filtered.length && <output>No matching members</output>}
    </Card>
  );
});
