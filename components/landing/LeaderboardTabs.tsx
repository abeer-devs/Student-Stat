"use client";

import { Crown } from "@phosphor-icons/react";
import { useState } from "react";
import { boards, type BoardId } from "@/lib/demo/leaderboards";
import { formatInt } from "@/lib/format";

const medal = ["text-state", "text-muted", "text-alert"] as const;

export function LeaderboardTabs({
  id = "leaderboards",
  compact = false,
}: {
  id?: string;
  compact?: boolean;
}) {
  const [active, setActive] = useState<BoardId>("global");
  const board = boards.find((b) => b.id === active) ?? boards[0];

  return (
    <section id={id} className="scroll-mt-24 border-b border-line nebula-wash">
      <div className={["section-shell", compact ? "py-10" : "py-16 md:py-24"].join(" ")}>
        {!compact ? (
          <>
            <p className="data-label text-signal">ARCADE LEADERBOARDS</p>
            <h2 className="mt-3 font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
              Climb the galactic ranks.
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-[1.65] text-muted">
              Illustrative boards. Your streak is judging you. One goal: the
              next node of evidence.
            </p>
          </>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-2">
          {boards.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setActive(b.id)}
              className={[
                "border px-3 py-2 text-left text-sm",
                active === b.id
                  ? "border-signal text-ink"
                  : "border-line text-muted hover:text-ink",
              ].join(" ")}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="mt-6 border border-line bg-panel">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="data-label text-muted">{board.label}</p>
            <p className="data-label text-signal">
              <span className="live-dot mr-2 align-middle" />
              LIVE
            </p>
          </div>
          <ul>
            {board.entries.map((entry) => (
              <li
                key={`${board.id}-${entry.rank}-${entry.name}`}
                className={[
                  "flex flex-wrap items-center gap-3 border-b border-line px-4 py-4 last:border-b-0",
                  entry.isYou ? "bg-synth-hi/10" : "",
                ].join(" ")}
              >
                <span
                  className={[
                    "w-8 font-mono text-lg",
                    entry.rank <= 3 ? medal[entry.rank - 1] : "text-muted",
                  ].join(" ")}
                >
                  {entry.rank}
                </span>
                {entry.rank <= 3 ? (
                  <Crown
                    size={16}
                    weight="fill"
                    className={medal[entry.rank - 1]}
                    aria-hidden
                  />
                ) : (
                  <span className="w-4" aria-hidden />
                )}
                <span
                  className="flex h-9 w-9 items-center justify-center border border-line bg-void font-mono text-xs text-muted"
                  aria-hidden
                >
                  {entry.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">
                    {entry.name}
                    {entry.isYou ? (
                      <span className="ml-2 data-label text-synth-hi">YOU</span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {entry.title} · {entry.guild}
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-ink">
                  <p>{formatInt(entry.xp)} XP</p>
                  <p className="text-muted">
                    Lv {entry.level}
                    {entry.streak != null ? ` · ${entry.streak}D` : ""}
                    {entry.accuracy != null ? ` · ${entry.accuracy}%` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
