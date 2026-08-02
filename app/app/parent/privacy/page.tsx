"use client";

import { useEffect, useState } from "react";
import { PageHeader, Panel } from "@/components/app/PageChrome";

const STORAGE_KEY = "student-stat-parent-privacy";

type Prefs = {
  weeklyEmail: boolean;
  streakAlerts: boolean;
  shareMastery: boolean;
};

const defaults: Prefs = {
  weeklyEmail: true,
  streakAlerts: false,
  shareMastery: true,
};

export default function ParentPrivacyPage() {
  const [prefs, setPrefs] = useState<Prefs>(defaults);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setPrefs({ ...defaults, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
  }, []);

  function toggle(key: keyof Prefs) {
    setPrefs((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  const rows: { key: keyof Prefs; label: string; detail: string }[] = [
    {
      key: "weeklyEmail",
      label: "Weekly summary",
      detail: "Plain-language email when the week closes.",
    },
    {
      key: "streakAlerts",
      label: "Streak alerts",
      detail: "Notify if a practice day is missed twice.",
    },
    {
      key: "shareMastery",
      label: "Share mastery bars",
      detail: "Show topic percentages on the parent progress view.",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Privacy"
        body="Control what this demo parent view stores locally. No server sync yet."
      />

      <Panel title="PREFERENCES">
        <ul className="divide-y divide-[var(--line)]">
          {rows.map((row) => (
            <li
              key={row.key}
              className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div>
                <p className="text-sm font-medium text-ink">{row.label}</p>
                <p className="mt-1 text-xs text-muted">{row.detail}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs[row.key]}
                onClick={() => toggle(row.key)}
                className={[
                  "h-8 min-w-14 border px-2 font-mono text-[10px]",
                  prefs[row.key]
                    ? "border-signal bg-signal text-crush"
                    : "border-line text-muted",
                ].join(" ")}
              >
                {prefs[row.key] ? "ON" : "OFF"}
              </button>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
