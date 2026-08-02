"use client";

import Image from "next/image";
import { ArrowRight, Lightbulb } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useReducer } from "react";
import { Button } from "@/components/ui/Button";
import { CrtPanel } from "@/components/ui/CrtPanel";
import { ProgressionStrip } from "@/components/landing/ProgressionStrip";
import {
  GameStatBar,
} from "@/components/game/GameStatBar";
import { QuestMap } from "@/components/landing/QuestMap";
import { duration, easeMechanical, swapTransition } from "@/lib/motion";
import {
  answerChoices,
  crystalsFromXp,
  heatCellClass,
  heatWeek,
  initialQuestState,
  QUEST_TARGET_XP,
  reduceQuest,
  xpProgress,
} from "@/lib/quest";
import { formatInt } from "@/lib/format";

export function Hero() {
  const reduce = useReducedMotion();
  const [quest, dispatch] = useReducer(reduceQuest, initialQuestState);
  const progress = xpProgress(quest.xp);

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/brand/student-stat-world-matte.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[72%_40%] opacity-55"
          priority
        />
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--hero-scrim)" }} />
      <div className="pointer-events-none absolute inset-0 retro-raster" />

      <div className="section-shell relative z-10 grid items-center gap-8 py-8 md:grid-cols-[5fr_7fr] md:gap-10 md:py-12 lg:gap-16 lg:min-h-[calc(100dvh-3.5rem)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.reveal, ease: easeMechanical }}
          className="max-w-xl"
        >
          <h1 className="font-display text-balance text-[clamp(2.5rem,5.5vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink">
            Progress you can feel.
          </h1>
          <p className="mt-5 max-w-[34rem] text-base leading-[1.6] text-muted">
            A Socratic AI tutor that connects every hint, mistake, and win to a
            skill path you can see.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button href="/login">
              Start free
              <ArrowRight
                size={15}
                weight="bold"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Button>
            <Button href="/#quest" variant="secondary">
              Play the demo
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          transition={{
            duration: duration.focal,
            delay: reduce ? 0 : 0.06,
            ease: easeMechanical,
          }}
          aria-live="polite"
        >
          <CrtPanel
            title="Tutor"
            meta="Live demo"
            live={quest.phase !== "correct"}
          >
          <div className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
            {[
              ["CONFIDENCE", `${quest.confidence}%`],
              ["SESSION XP", `+${Math.max(quest.xp - initialQuestState.xp, 0)}`],
              ["STREAK", `${quest.streak}D`],
              ["COMBO", quest.combo > 0 ? `${quest.combo}x` : "0x"],
            ].map(([label, value], index) => (
              <div
                key={label}
                className={[
                  "px-3 py-3 sm:px-4 sm:py-4",
                  index % 2 === 0 ? "border-r border-line" : "",
                  index < 2 ? "border-b border-line sm:border-b-0" : "",
                  index === 2 ? "sm:border-r border-line" : "",
                ].join(" ")}
              >
                <p className="data-label text-muted">{label}</p>
                <p
                  className={[
                    "mt-2 font-mono text-base sm:text-lg",
                    label === "COMBO" && quest.combo > 1
                      ? "text-state"
                      : "text-ink",
                  ].join(" ")}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="border-b border-line p-4 md:p-5">
            <p className="data-label text-state">
              ACTIVE CONCEPT / FRACTIONS OF A SET
            </p>
            <p className="mt-3 font-mono text-sm leading-[1.6] text-ink caret-blink">
              Before we solve it, what does the whole set represent?
            </p>

            <div className="mt-4 grid gap-2">
              {answerChoices.map((choice, choiceIndex) => {
                const selected = quest.selectedAnswer === choice.id;
                const showResult = quest.phase === "correct" || quest.phase === "wrong";
                const isCorrect = choice.correct;
                const key = String.fromCharCode(65 + choiceIndex);

                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={quest.phase === "correct"}
                    aria-label={
                      showResult && selected
                        ? `${choice.label}, ${isCorrect ? "correct" : "try again"}`
                        : choice.label
                    }
                    onClick={() =>
                      dispatch({ type: "answer", choice: choice.id })
                    }
                    className={[
                      "flex items-start gap-3 border px-3 py-3 text-left text-sm transition-colors duration-150",
                      selected && isCorrect
                        ? "border-signal bg-signal/10 text-ink"
                        : selected && !isCorrect
                          ? "border-alert bg-alert/10 text-ink"
                          : "border-line bg-void text-ink hover:border-signal",
                      quest.phase === "correct" && !isCorrect
                        ? "opacity-45"
                        : "",
                    ].join(" ")}
                  >
                    <kbd className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center border border-line bg-panel-raised px-1 font-mono text-[10px] text-muted">
                      {key}
                    </kbd>
                    <span className="flex-1">
                      <span>{choice.label}</span>
                      {showResult && selected ? (
                        <span className="ml-2 data-label text-muted" aria-hidden>
                          {isCorrect ? "CORRECT" : "TRY AGAIN"}
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => dispatch({ type: "hint" })}
                disabled={quest.phase === "correct" || quest.hintDepth >= 2}
                className="inline-flex items-center gap-2 border border-line px-3 py-2 text-xs font-semibold text-muted transition-colors duration-150 hover:border-state hover:text-state disabled:opacity-40"
              >
                <Lightbulb size={14} weight="bold" />
                Smaller hint
              </button>
              {quest.phase === "correct" ? (
                <button
                  type="button"
                  onClick={() => dispatch({ type: "reset" })}
                  className="border border-line px-3 py-2 text-xs font-semibold text-muted transition-colors duration-150 hover:border-signal hover:text-signal"
                >
                  Replay
                </button>
              ) : null}
            </div>

            <AnimatePresence mode="wait">
              {quest.hintDepth > 0 ? (
                <motion.div
                  key={quest.hintDepth}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={swapTransition}
                  className="mt-4 border border-state/50 bg-state/10 px-3 py-3"
                >
                  <p className="data-label text-state">
                    HINT {quest.hintDepth}
                  </p>
                  <p className="mt-2 text-sm leading-[1.55] text-ink">
                    {quest.hintDepth === 1
                      ? "Point to every item first. That complete group is the whole."
                      : "Shade only after the whole is named. The part never defines the set."}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <AnimatePresence>
              {quest.phase === "correct" ? (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0 }}
                  transition={{
                    duration: duration.reveal,
                    ease: easeMechanical,
                  }}
                  className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border border-signal bg-signal/10 px-3 py-3"
                >
                  <span className="data-label text-signal">NODE UNLOCKED</span>
                  <motion.span
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-mono text-sm text-signal"
                  >
                    +{Math.max(quest.xp - initialQuestState.xp, 0)} XP
                  </motion.span>
                  {quest.combo > 1 ? (
                    <span className="border border-state px-2 py-0.5 data-label text-state">
                      {quest.combo}x COMBO
                    </span>
                  ) : null}
                  <span className="data-label text-state">
                    {quest.hintDepth === 0 ? "CLEAN CLEAR" : "HINTED CLEAR"}
                  </span>
                  <span className="data-label text-muted">MISSION STEP +1</span>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <p className="mt-4 text-xs leading-[1.5] text-muted">
              {quest.statusMessage}
            </p>
          </div>

          <div className="relative min-h-[180px] border-b border-line p-4 hairline-grid md:min-h-[210px] md:p-5">
            <p className="data-label text-muted">SKILL PATH / FRACTIONS</p>
            <div className="mt-3 h-[140px] md:h-[160px]">
              <QuestMap
                unlockedThrough={quest.unlockedThrough}
                pathProgress={
                  reduce
                    ? (quest.unlockedThrough + 1) / 5
                    : Math.max(0.28, (quest.unlockedThrough + 1) / 5)
                }
              />
            </div>
          </div>

          <div className="border-b border-line px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <p className="data-label text-muted">14-day heat</p>
              <p className="text-[11px] font-medium tracking-[0.04em] text-alert">
                Illustrative
              </p>
            </div>
            <div className="mt-3 flex gap-1" aria-hidden>
              {heatWeek.map((level, index) => (
                <span
                  key={index}
                  className={["h-4 flex-1 border", heatCellClass(level)].join(
                    " ",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="border-t border-line px-3 py-3">
            <GameStatBar
              streak={quest.streak}
              xp={quest.xp}
              crystals={crystalsFromXp(quest.xp)}
              illustrative
            />
          </div>

          <ProgressionStrip
            unlockIndex={quest.unlockedThrough}
            streak={quest.streak}
            highlight={quest.phase === "correct"}
            xpLabel={`${formatInt(quest.xp)} / ${formatInt(QUEST_TARGET_XP)} XP`}
            progress={progress}
          />
          </CrtPanel>
        </motion.div>
      </div>
    </section>
  );
}
