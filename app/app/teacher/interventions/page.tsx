"use client";

import { useState, type FormEvent } from "react";
import { PageHeader, Panel } from "@/components/app/PageChrome";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { demoStudents, topicGaps } from "@/lib/demo/data";

type Action = {
  id: string;
  kind: string;
  detail: string;
};

export default function TeacherInterventionsPage() {
  const [kind, setKind] = useState("assignment");
  const [target, setTarget] = useState(demoStudents[1]?.id ?? "");
  const [note, setNote] = useState("");
  const [queue, setQueue] = useState<Action[]>([
    {
      id: "a1",
      kind: "Nudge",
      detail: "Dev M. · whole-of-set retrieval before Friday",
    },
  ]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!note.trim()) return;
    const student = demoStudents.find((s) => s.id === target);
    const label =
      kind === "assignment"
        ? "Assignment"
        : kind === "nudge"
          ? "Nudge"
          : "Goal";
    setQueue((prev) => [
      {
        id: `a-${Date.now()}`,
        kind: label,
        detail: `${student?.name ?? "Student"} · ${note.trim()}`,
      },
      ...prev,
    ]);
    setNote("");
  }

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Interventions"
        body="Queue a targeted assignment, nudge, or goal. Stored in this browser session only."
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Panel title="Create">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-medium text-ink">Type</p>
              <div className="grid grid-cols-3 border border-line">
                {[
                  ["assignment", "Assign"],
                  ["nudge", "Nudge"],
                  ["goal", "Goal"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setKind(id)}
                    className={[
                      "border-r border-line py-2 text-sm last:border-r-0",
                      kind === id
                        ? "bg-signal text-crush"
                        : "text-muted hover:text-ink",
                    ].join(" ")}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Student</span>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full border border-line bg-void px-3 py-2.5 text-sm text-ink"
              >
                {demoStudents.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <Input
              label="Detail"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Topic focus or message"
            />

            <p className="text-xs text-muted">
              Suggested focus: {topicGaps[1]?.label ?? "Equivalent fractions"}
            </p>

            <Button type="submit" className="w-full">
              Queue action
            </Button>
          </form>
        </Panel>

        <Panel title="Queue">
          <ul className="space-y-2">
            {queue.map((item) => (
              <li
                key={item.id}
                className="border border-line bg-void px-3 py-3 text-sm text-ink"
              >
                <span className="data-label text-state">{item.kind.toUpperCase()}</span>
                <p className="mt-2">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
