"use client";

import { Check, LockSimple, Shield } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  achievements,
  equippedLoot,
  nextUnlockLabel,
  type ChapterLoot,
} from "@/lib/quest";
import { duration, easeMechanical } from "@/lib/motion";

type ProgressionStripProps = {
  unlockIndex: number;
  streak: number;
  xpLabel?: string;
  progress?: number;
  highlight?: boolean;
  compact?: boolean;
  className?: string;
};

const rarityBorder: Record<ChapterLoot["rarity"], string> = {
  common: "border-line text-ink",
  rare: "border-state/60 text-ink",
  epic: "border-signal text-ink",
};

export function ProgressionStrip({
  unlockIndex,
  streak,
  xpLabel,
  progress,
  highlight = false,
  compact = false,
  className = "",
}: ProgressionStripProps) {
  const reduce = useReducedMotion();
  const next = nextUnlockLabel(unlockIndex);
  const loot = equippedLoot(unlockIndex);
  const badgeSlice = achievements.slice(0, compact ? 3 : 4);

  return (
    <div
      className={["border-t border-line", className].join(" ")}
      aria-label="Illustrative progression"
    >
      <div
        className={[
          "grid gap-0",
          compact
            ? "grid-cols-2 sm:grid-cols-4"
            : "grid-cols-2 sm:grid-cols-[auto_1fr_auto_auto]",
        ].join(" ")}
      >
        <div className="border-b border-r border-line px-3 py-3 sm:border-b-0">
          <p className="data-label text-muted">STREAK</p>
          <div className="mt-2 flex items-center gap-2">
            <span
              className={[
                "flex h-7 w-7 items-center justify-center border",
                highlight
                  ? "border-state bg-state text-crush"
                  : "border-state/50 text-state",
              ].join(" ")}
            >
              <Shield size={13} weight="bold" />
            </span>
            <motion.span
              key={streak}
              initial={reduce ? false : { opacity: 0.5 }}
              animate={{ opacity: 1 }}
              className="font-mono text-sm text-ink"
            >
              {streak}D
            </motion.span>
          </div>
        </div>

        <div className="border-b border-line px-3 py-3 sm:border-b-0 sm:border-r">
          <p className="data-label text-muted">NEXT UNLOCK</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={next}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: duration.swap, ease: easeMechanical }}
              className="mt-2 font-mono text-sm text-signal"
            >
              {next}
            </motion.p>
          </AnimatePresence>
        </div>

        <div
          className={[
            "border-b border-line px-3 py-3 sm:border-b-0",
            compact ? "border-r sm:border-r" : "col-span-2 border-r-0 sm:col-span-1 sm:border-r",
          ].join(" ")}
        >
          <p className="data-label text-muted">BADGES</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {badgeSlice.map((badge) => {
              const earned = unlockIndex >= badge.unlocksAtChapter;
              return (
                <li key={badge.id} title={earned ? badge.detail : "Locked"}>
                  <motion.span
                    initial={false}
                    animate={
                      reduce
                        ? undefined
                        : { scale: earned && highlight ? [1, 1.06, 1] : 1 }
                    }
                    transition={{ duration: duration.feedback }}
                    className={[
                      "inline-flex items-center gap-1 border px-1.5 py-1 font-mono text-[10px]",
                      earned
                        ? "border-state/50 bg-state/10 text-ink"
                        : "border-line text-muted",
                    ].join(" ")}
                  >
                    {earned ? (
                      <Check size={10} weight="bold" className="text-state" />
                    ) : (
                      <LockSimple size={10} weight="bold" />
                    )}
                    <span className="max-w-[7rem] truncate">{badge.label}</span>
                  </motion.span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="px-3 py-3">
          <p className="data-label text-muted">EQUIPPED</p>
          <AnimatePresence mode="wait">
            <motion.p
              key={loot?.id ?? "empty"}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: duration.swap, ease: easeMechanical }}
              className={[
                "mt-2 inline-block border px-2 py-1 font-mono text-[11px]",
                loot ? rarityBorder[loot.rarity] : "border-line text-muted",
              ].join(" ")}
            >
              {loot ? loot.label : "EMPTY"}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {xpLabel != null && progress != null ? (
        <div className="border-t border-line px-3 py-3">
          <div className="flex items-center justify-between gap-3 data-label text-muted">
            <span>LEVEL 12</span>
            <span>{xpLabel}</span>
          </div>
          <div className="pixel-meter mt-2">
            <motion.div
              initial={false}
              animate={{ scaleX: progress }}
              transition={{ duration: duration.focal, ease: easeMechanical }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
