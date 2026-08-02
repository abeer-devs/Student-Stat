"use client";

import Image from "next/image";
import { Check, LockSimple } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QuestMap } from "@/components/landing/QuestMap";
import { CrtPanel } from "@/components/ui/CrtPanel";
import { duration, easeMechanical, revealTransition } from "@/lib/motion";
import {
  achievements,
  campaignChapters,
  campaignXp,
  CAMPAIGN_XP_TOTAL,
  chapterLoot,
  chapterProgress,
  CHAPTER_XP,
  dailyMission,
  questNodes,
} from "@/lib/quest";

export function QuestCampaign() {
  const reduce = useReducedMotion();
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeChapter, setActiveChapter] = useState(0);
  const [lootFlash, setLootFlash] = useState<string | null>(null);
  const prevChapter = useRef(0);

  useEffect(() => {
    const nodes = chapterRefs.current.filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    // A thin band across the viewport middle acts as a single scan line, so
    // exactly one chapter can own the active state at any scroll position.
    const visible = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number(
            (entry.target as HTMLElement).dataset.chapterIndex,
          );
          if (Number.isNaN(index)) continue;
          if (entry.isIntersecting) visible.add(index);
          else visible.delete(index);
        }
        if (visible.size > 0) {
          setActiveChapter(Math.min(...visible));
          return;
        }
        // Band sits between two chapters or past the campaign: latch to the
        // nearest edge so the map never freezes mid-run.
        const midpoint = window.innerHeight / 2;
        if (nodes[nodes.length - 1].getBoundingClientRect().bottom < midpoint) {
          setActiveChapter(nodes.length - 1);
        } else if (nodes[0].getBoundingClientRect().top > midpoint) {
          setActiveChapter(0);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (activeChapter <= prevChapter.current) {
      prevChapter.current = activeChapter;
      return;
    }
    prevChapter.current = activeChapter;
    const label = chapterLoot[activeChapter]?.label ?? null;
    setLootFlash(label);
    if (!label) return;
    const timer = window.setTimeout(() => setLootFlash(null), 1600);
    return () => window.clearTimeout(timer);
  }, [activeChapter]);

  const jumpToChapter = useCallback(
    (index: number) => {
      chapterRefs.current[index]?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
    },
    [reduce],
  );

  const pathProgress = useMemo(
    () => chapterProgress(activeChapter),
    [activeChapter],
  );

  const unlockedThrough = Math.min(activeChapter, questNodes.length - 1);
  const current = campaignChapters[activeChapter];
  const xp = campaignXp(activeChapter);
  const xpRatio = xp / CAMPAIGN_XP_TOTAL;
  const cleared = activeChapter >= campaignChapters.length - 1;

  return (
    <section
      id="quest"
      className="scroll-mt-20 border-b border-line"
      aria-label="Playable learning quest"
    >
      <div className="section-shell py-16 md:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-[var(--type-h2)] font-medium leading-[1.05] tracking-[-0.035em] text-ink">
            One loop. Every session.
          </h2>
          <p className="mt-5 max-w-[58ch] text-base leading-[1.6] text-muted">
            Scroll the campaign, or jump a chapter. The map, tutor, XP, and
            unlocks stay locked to the same learning state.
          </p>
        </div>

        <div className="mt-8 grid gap-3 border-2 border-line bg-panel sm:grid-cols-[1fr_auto]">
          <div className="px-4 py-4 md:px-5">
            <p className="data-label text-state">DAILY MISSION // SYS</p>
            <p className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-ink">
              {dailyMission.title}
            </p>
            <div className="mt-3 flex gap-1.5" aria-label="Mission progress">
              {dailyMission.progress.map((done, index) => (
                <span
                  key={index}
                  className={[
                    "flex h-7 w-7 items-center justify-center border",
                    done
                      ? "border-state bg-state text-crush"
                      : "border-line text-muted",
                  ].join(" ")}
                >
                  {done ? (
                    <Check size={12} weight="bold" />
                  ) : (
                    <span className="font-mono text-[10px]">{index + 1}</span>
                  )}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-6 border-t border-line px-4 py-4 sm:border-l sm:border-t-0 md:px-5">
            <div>
              <p className="data-label text-muted">REWARD</p>
              <p className="mt-1 font-mono text-lg text-ink">
                +{dailyMission.reward} XP
              </p>
            </div>
            <span className="border border-line px-2 py-1 data-label text-muted">
              2 / 3
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <div className="lg:sticky lg:top-20 lg:self-start">
            <CrtPanel
              title="QUESTMAP.SYS"
              meta={cleared ? "NODE A1 // CLEAR" : `CH ${activeChapter + 1} // RUN`}
              live={!cleared}
            >
              <div className="relative min-h-[168px] border-b border-line">
                <Image
                  src="/brand/student-stat-quest-matte.png"
                  alt="A quiet learning corridor with doors, diagrams, and amber path markers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover opacity-80"
                />
                <div className="pointer-events-none absolute inset-0" style={{ background: "var(--image-scrim)" }} />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="data-label text-state">QUEST MAP / FRACTIONS</p>
                  <p className="mt-2 max-w-[28ch] font-display text-xl font-medium tracking-[-0.02em] text-ink">
                    {current.title}
                  </p>
                </div>
                {lootFlash ? (
                  <motion.div
                    key={lootFlash}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-3 top-3 border border-signal bg-panel px-3 py-2"
                  >
                    <p className="data-label text-signal">LOOT DROPPED</p>
                    <p className="mt-1 font-mono text-xs text-ink">{lootFlash}</p>
                  </motion.div>
                ) : null}
              </div>

              <div className="border-b border-line p-4 hairline-grid md:p-5">
                <div className="h-[150px] md:h-[164px]">
                  <QuestMap
                    unlockedThrough={unlockedThrough}
                    activeIndex={activeChapter}
                    pathProgress={pathProgress}
                  />
                </div>
              </div>

              <div className="border-b border-line px-4 py-4 md:px-5">
                <div className="flex items-baseline justify-between">
                  <p className="data-label text-muted">RUN XP</p>
                  <p className="font-mono text-sm text-ink">
                    <motion.span
                      key={xp}
                      initial={reduce ? false : { opacity: 0.4 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: duration.feedback }}
                    >
                      {xp}
                    </motion.span>
                    <span className="text-muted"> / {CAMPAIGN_XP_TOTAL}</span>
                  </p>
                </div>
                <div
                  className="pixel-meter mt-3 overflow-hidden"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={CAMPAIGN_XP_TOTAL}
                  aria-valuenow={xp}
                  aria-label="Campaign experience earned"
                >
                  <motion.div
                    initial={false}
                    animate={{ scaleX: xpRatio }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: duration.focal, ease: easeMechanical }
                    }
                  />
                </div>
                <p className="mt-3 font-mono text-xs text-state">
                  {cleared
                    ? "NODE A1 CLEARED"
                    : `+${CHAPTER_XP[activeChapter]} THIS CHAPTER`}
                </p>
              </div>

              <div className="border-b border-line px-4 py-3 md:px-5">
                <p className="data-label text-muted">CHAPTER LOOT</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {chapterLoot.map((item, index) => {
                    const earned = activeChapter >= index;
                    return (
                      <li
                        key={item.id}
                        title={earned ? item.label : "Locked"}
                        className={[
                          "border px-2 py-1 font-mono text-[11px]",
                          earned
                            ? "border-state/50 text-ink"
                            : "border-line text-muted",
                        ].join(" ")}
                      >
                        {earned ? item.label : "????"}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="grid grid-cols-3 border-b border-line">
                {[
                  ["CHAPTER", `${activeChapter + 1}/${campaignChapters.length}`],
                  ["NODE", current.nodeId],
                  ["STATE", cleared ? "EARNED" : "ACTIVE"],
                ].map(([label, value], index) => (
                  <div
                    key={label}
                    className={[
                      "px-3 py-3",
                      index < 2 ? "border-r border-line" : "",
                    ].join(" ")}
                  >
                    <p className="data-label text-muted">{label}</p>
                    <p className="mt-1 font-mono text-sm text-ink">{value}</p>
                  </div>
                ))}
              </div>

              <div className="border-b border-line p-4 md:p-5">
                <p className="data-label text-muted">COMPANION</p>
                <motion.p
                  key={current.tutor}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.swap, ease: easeMechanical }}
                  className="mt-3 font-mono text-sm leading-[1.65] text-ink caret-blink"
                >
                  {current.tutor}
                </motion.p>
                <p className="mt-4 data-label text-state">{current.signal}</p>
              </div>

              <div>
                <p className="px-4 pt-4 data-label text-muted md:px-5">
                  UNLOCKS
                </p>
                <ul className="mt-3 grid grid-cols-4 border-t border-line">
                  {achievements.map((badge, index) => {
                    const earned = activeChapter >= badge.unlocksAtChapter;
                    return (
                      <li
                        key={badge.id}
                        title={earned ? badge.detail : "Locked"}
                        className={[
                          "px-3 py-3",
                          index < 3 ? "border-r border-line" : "",
                        ].join(" ")}
                      >
                        <motion.div
                          initial={false}
                          animate={
                            reduce
                              ? { opacity: earned ? 1 : 0.4 }
                              : {
                                  opacity: earned ? 1 : 0.4,
                                  scale: earned ? 1 : 0.96,
                                }
                          }
                          transition={{
                            duration: duration.swap,
                            ease: easeMechanical,
                          }}
                          className="origin-left"
                        >
                          <span
                            className={[
                              "flex h-5 w-5 items-center justify-center border",
                              earned
                                ? "border-state bg-state text-crush"
                                : "border-line text-muted",
                            ].join(" ")}
                          >
                            {earned ? (
                              <Check size={11} weight="bold" />
                            ) : (
                              <LockSimple size={11} weight="bold" />
                            )}
                          </span>
                          <span className="mt-2 block font-mono text-[11px] leading-[1.35] text-ink">
                            {badge.label}
                          </span>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </CrtPanel>
          </div>

          <div>
            <div className="flex items-center gap-2 border-2 border-line bg-panel p-2">
              <span className="px-2 data-label text-muted">CHAPTER</span>
              <div className="flex flex-1 gap-1.5">
                {campaignChapters.map((chapter, index) => {
                  const isActive = index === activeChapter;
                  const isDone = index < activeChapter;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => jumpToChapter(index)}
                      aria-current={isActive ? "step" : undefined}
                      aria-label={`Chapter ${index + 1}: ${chapter.title}`}
                      className={[
                        "flex-1 border px-2 py-2 font-mono text-xs transition-colors duration-150",
                        isActive
                          ? "border-signal bg-signal text-crush"
                          : isDone
                            ? "border-state/60 text-state hover:bg-panel-raised"
                            : "border-line text-muted hover:bg-panel-raised hover:text-ink",
                      ].join(" ")}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </button>
                  );
                })}
              </div>
            </div>

            <ol className="mt-4 space-y-4 md:space-y-8">
              {campaignChapters.map((chapter, index) => {
                const complete = index < activeChapter;
                const active = index === activeChapter;
                const locked = index > activeChapter;

                return (
                  <li
                    key={chapter.id}
                    ref={(node) => {
                      chapterRefs.current[index] = node;
                    }}
                    data-chapter-index={index}
                    id={index === 0 ? "how" : undefined}
                    className={[
                      "border transition-colors duration-200",
                      active
                        ? "border-signal bg-ink text-void"
                        : "border-line bg-panel text-ink hover:bg-panel-raised",
                    ].join(" ")}
                  >
                    <ChapterCard
                      index={index}
                      title={chapter.title}
                      body={chapter.body}
                      signal={chapter.signal}
                      complete={complete}
                      active={active}
                      locked={locked}
                      xp={CHAPTER_XP[index]}
                      reduce={Boolean(reduce)}
                    />
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div
          id="product"
          className="mt-16 scroll-mt-20 grid gap-4 border border-line bg-panel md:grid-cols-3"
        >
          {[
            [
              "Socratic by default",
              "Questions and hints come first. Direct answers wait until the reasoning is ready.",
            ],
            [
              "Explains your way",
              "Visual, stepwise, and story explanations stay tied to the same concept evidence.",
            ],
            [
              "Links concepts",
              "Every stuck moment maps back to the skill graph, so prerequisite gaps stay visible.",
            ],
          ].map(([title, body], index) => (
            <motion.div
              key={title}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                ...revealTransition,
                delay: reduce ? 0 : index * 0.05,
              }}
              className={[
                "p-6",
                index < 2 ? "border-b border-line md:border-b-0 md:border-r" : "",
              ].join(" ")}
            >
              <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-muted">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChapterCard({
  index,
  title,
  body,
  signal,
  complete,
  active,
  locked,
  xp,
  reduce,
}: {
  index: number;
  title: string;
  body: string;
  signal: string;
  complete: boolean;
  active: boolean;
  locked: boolean;
  xp: number;
  reduce: boolean;
}) {
  return (
    <div className="p-5 md:min-h-[224px] md:p-8">
      <div className="flex items-start gap-4">
        <span
          className={[
            "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border",
            complete
              ? "border-state bg-state text-crush"
              : active
                ? "border-void bg-signal text-crush"
                : "border-line bg-void text-muted",
          ].join(" ")}
        >
          {complete ? (
            <Check size={15} weight="bold" />
          ) : locked ? (
            <LockSimple size={15} weight="bold" />
          ) : (
            <span className="font-mono text-xs">{index + 1}</span>
          )}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
              {title}
            </h3>
            <motion.span
              key={complete ? "complete" : active ? "active" : "ahead"}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: duration.feedback }}
              className={[
                "data-label",
                active
                  ? "text-void/70"
                  : complete
                    ? "text-state"
                    : "text-muted",
              ].join(" ")}
            >
              {complete ? `+${xp} XP` : active ? "ACTIVE" : "LOCKED"}
            </motion.span>
          </div>
          <p
            className={[
              "mt-3 max-w-[54ch] text-sm leading-[1.65]",
              active ? "text-void/75" : "text-muted",
            ].join(" ")}
          >
            {body}
          </p>
          <p
            className={[
              "mt-4 data-label",
              active ? "text-void/65" : complete ? "text-state" : "text-muted",
            ].join(" ")}
          >
            {signal}
          </p>
        </div>
      </div>
    </div>
  );
}
