"use client";

import {
  Diamond,
  Fire,
  Ranking,
  Star,
  type Icon,
} from "@phosphor-icons/react";
import { formatInt } from "@/lib/format";

export type GameStat = {
  id: string;
  label: string;
  value: string;
  /** Only one cell should be lit (25% phosphor). */
  lit?: boolean;
  tone: "state" | "signal" | "ink";
  Icon: Icon;
};

type GameStatBarProps = {
  streak: number;
  xp: number;
  crystals: number;
  rank?: number;
  className?: string;
  illustrative?: boolean;
  /** Compact single-row strip (ref: HUD bar) */
  variant?: "strip" | "cards";
};

export function gameStatsFromValues(
  streak: number,
  xp: number,
  crystals: number,
  rank?: number,
): GameStat[] {
  const stats: GameStat[] = [
    {
      id: "streak",
      label: "STREAK",
      value: `${streak} Days`,
      lit: true,
      tone: "state",
      Icon: Fire,
    },
    {
      id: "xp",
      label: "XP",
      value: formatInt(xp),
      lit: false,
      tone: "ink",
      Icon: Star,
    },
    {
      id: "crystals",
      label: "CRYSTALS",
      value: formatInt(crystals),
      lit: false,
      tone: "ink",
      Icon: Diamond,
    },
  ];
  if (rank != null) {
    stats.push({
      id: "rank",
      label: "RANK",
      value: `#${rank}`,
      lit: false,
      tone: "ink",
      Icon: Ranking,
    });
  }
  return stats;
}

function cellClasses(stat: GameStat) {
  if (!stat.lit) {
    return {
      icon: "border-line text-muted",
      value: "text-ink",
    };
  }
  if (stat.tone === "state") {
    return {
      icon: "border-state/40 text-state",
      value: "text-state",
    };
  }
  return {
    icon: "border-signal/40 text-signal",
    value: "text-signal",
  };
}

export function GameStatBar({
  streak,
  xp,
  crystals,
  rank,
  className = "",
  illustrative = false,
  variant = "strip",
}: GameStatBarProps) {
  const stats = gameStatsFromValues(streak, xp, crystals, rank);
  const cols =
    stats.length === 4
      ? "grid-cols-2 sm:grid-cols-4"
      : "grid-cols-3";

  if (variant === "cards") {
    return (
      <div className={className}>
        {illustrative ? (
          <p className="mb-2 data-label text-muted">ILLUSTRATIVE LOADOUT</p>
        ) : null}
        <ul
          className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
          aria-label={illustrative ? "Illustrative mission status" : "Mission status"}
        >
          {stats.map((stat) => {
            const tone = cellClasses(stat);
            return (
              <li
                key={stat.id}
                className="matte-frame border border-line bg-panel px-3 py-3"
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={[
                      "flex h-8 w-8 shrink-0 items-center justify-center border",
                      tone.icon,
                    ].join(" ")}
                    aria-hidden
                  >
                    <stat.Icon size={15} weight="bold" />
                  </span>
                  <div>
                    <p className="data-label text-muted">{stat.label}</p>
                    <p
                      className={[
                        "mt-1 font-mono text-sm font-medium",
                        tone.value,
                      ].join(" ")}
                    >
                      {stat.value}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div
      className={[
        "matte-frame is-live border border-line bg-panel nebula-wash",
        className,
      ].join(" ")}
      data-chrome="play"
      aria-label={illustrative ? "Illustrative loadout stats" : "Loadout stats"}
    >
      {illustrative ? (
        <p className="border-b border-line px-3 py-1.5 text-[11px] font-medium tracking-[0.04em] text-muted">
          Illustrative loadout
        </p>
      ) : null}
      <ul className={["grid divide-x divide-line", cols].join(" ")}>
        {stats.map((stat) => {
          const tone = cellClasses(stat);
          return (
            <li
              key={stat.id}
              className="flex items-center gap-3 px-3 py-3 sm:px-4"
            >
              <span
                className={[
                  "flex h-8 w-8 shrink-0 items-center justify-center border",
                  tone.icon,
                ].join(" ")}
                aria-hidden
              >
                <stat.Icon size={15} weight="bold" />
              </span>
              <div className="min-w-0">
                <p className="data-label text-muted">{stat.label}</p>
                <p
                  className={[
                    "mt-1 truncate font-mono text-sm tracking-tight",
                    tone.value,
                  ].join(" ")}
                >
                  {stat.value}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
