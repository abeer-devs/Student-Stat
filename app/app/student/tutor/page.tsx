"use client";

import { Lightbulb } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useReducer, useState, useTransition } from "react";
import { PageHeader } from "@/components/app/PageChrome";
import { CrtPanel } from "@/components/ui/CrtPanel";
import { ProgressionStrip } from "@/components/landing/ProgressionStrip";
import { QuestMap } from "@/components/landing/QuestMap";
import { awardTutorClear } from "@/lib/game/actions";
import { swapTransition } from "@/lib/motion";
import {
  answerChoices,
  heatCellClass,
  heatWeek,
  initialQuestState,
  QUEST_TARGET_XP,
  reduceQuest,
  xpProgress,
  type AnswerChoice,
} from "@/lib/quest";
import { formatInt } from "@/lib/format";

export default function StudentTutorPage() {
  const reduce = useReducedMotion();
  const [quest, dispatch] = useReducer(reduceQuest, initialQuestState);
  const [syncNote, setSyncNote] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const progress = xpProgress(quest.xp);

  function onAnswer(choice: AnswerChoice) {
    const hintDepth = quest.hintDepth;
    dispatch({ type: "answer", choice });
    const selected = answerChoices.find((c) => c.id === choice);
    if (!selected?.correct) return;
    start(async () => {
      const result = await awardTutorClear(hintDepth);
      if (result.ok) {
        setSyncNote(`Synced +${result.earned} XP to your account`);
      } else if (
        result.error === "Supabase not configured" ||
        result.error === "Not signed in"
      ) {
        setSyncNote("Local clear only (sign in with Supabase to sync)");
      } else {
        setSyncNote(result.error);
      }
    });
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Tutor session"
        body="Clear a node to earn XP. Progress syncs to Supabase when you are signed in."
        meta={pending ? "Syncing" : "Session"}
      />

      <CrtPanel
        title="Tutor"
        meta="Live"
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
                "px-3 py-3",
                index % 2 === 0 ? "border-r border-line" : "",
                index < 2 ? "border-b border-line sm:border-b-0" : "",
                index === 2 ? "sm:border-r border-line" : "",
              ].join(" ")}
            >
              <p className="data-label text-muted">{label}</p>
              <p
                className={[
                  "mt-2 font-mono text-base",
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
              const showResult =
                quest.phase === "correct" || quest.phase === "wrong";
              const isCorrect = choice.correct;
              const key = String.fromCharCode(65 + choiceIndex);
              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={quest.phase === "correct" || pending}
                  onClick={() => onAnswer(choice.id)}
                  className={[
                    "flex items-start gap-3 border px-3 py-3 text-left text-sm",
                    selected && isCorrect
                      ? "border-signal bg-signal/10"
                      : selected && !isCorrect
                        ? "border-alert bg-alert/10"
                        : "border-line bg-void hover:border-signal",
                  ].join(" ")}
                >
                  <kbd className="mt-0.5 inline-flex h-5 min-w-5 items-center justify-center border border-line bg-panel-raised px-1 font-mono text-[10px] text-muted">
                    {key}
                  </kbd>
                  <span>{choice.label}</span>
                  {showResult && selected ? (
                    <span className="ml-auto data-label text-muted">
                      {isCorrect ? "CORRECT" : "TRY AGAIN"}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => dispatch({ type: "hint" })}
            disabled={quest.phase === "correct" || quest.hintDepth >= 2}
            className="mt-4 inline-flex items-center gap-2 border border-line px-3 py-2 text-xs font-semibold text-muted hover:border-state hover:text-state disabled:opacity-40"
          >
            <Lightbulb size={14} weight="bold" />
            Smaller hint
          </button>
          <AnimatePresence mode="wait">
            {quest.hintDepth > 0 ? (
              <motion.div
                key={quest.hintDepth}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={swapTransition}
                className="mt-4 border border-state/50 bg-state/10 px-3 py-3"
              >
                <p className="data-label text-state">HINT {quest.hintDepth}</p>
                <p className="mt-2 text-sm text-ink">
                  {quest.hintDepth === 1
                    ? "Point to every item first. That complete group is the whole."
                    : "Shade only after the whole is named. The part never defines the set."}
                </p>
              </motion.div>
            ) : null}
          </AnimatePresence>
          {quest.phase === "correct" ? (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 border border-signal bg-signal/10 px-3 py-2 font-mono text-sm text-signal"
            >
              +{Math.max(quest.xp - initialQuestState.xp, 0)} XP
              {quest.combo > 1 ? ` · ${quest.combo}x COMBO` : ""}
            </motion.p>
          ) : null}
          <p className="mt-4 text-xs text-muted">{quest.statusMessage}</p>
          {syncNote ? (
            <p className="mt-2 font-mono text-[11px] text-state">{syncNote}</p>
          ) : null}
        </div>

        <div className="relative min-h-[160px] border-b border-line p-4 hairline-grid">
          <div className="h-[140px]">
            <QuestMap
              unlockedThrough={quest.unlockedThrough}
              pathProgress={Math.max(0.28, (quest.unlockedThrough + 1) / 5)}
            />
          </div>
        </div>

        <div className="border-b border-line px-4 py-3">
          <div className="flex gap-1" aria-hidden>
            {heatWeek.map((level, index) => (
              <span
                key={index}
                className={["h-3 flex-1 border", heatCellClass(level)].join(
                  " ",
                )}
              />
            ))}
          </div>
        </div>

        <ProgressionStrip
          unlockIndex={quest.unlockedThrough}
          streak={quest.streak}
          highlight={quest.phase === "correct"}
          xpLabel={`${formatInt(quest.xp)} / ${formatInt(QUEST_TARGET_XP)} XP`}
          progress={progress}
        />
      </CrtPanel>
    </div>
  );
}
