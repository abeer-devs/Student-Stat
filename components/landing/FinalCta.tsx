"use client";

import { ArrowUpRight, Check } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { CrtPanel } from "@/components/ui/CrtPanel";
import { ProgressionStrip } from "@/components/landing/ProgressionStrip";
import { duration, easeMechanical } from "@/lib/motion";
import { initialQuestState } from "@/lib/quest";

const resolved = [
  { label: "Parts", state: "done" },
  { label: "Sets", state: "done" },
  { label: "Compare", state: "active" },
] as const;

export function FinalCta() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden py-20 md:py-32 nebula-wash">
      <div className="section-shell relative">
        <CrtPanel title="Ready" meta="Path clear" live>
          <div className="relative grid md:grid-cols-[8fr_4fr]">
            <div className="p-7 md:p-12 lg:p-16">
              <h2 className="max-w-[14ch] font-display text-[var(--type-h2)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
                Ready to level your learning?
              </h2>
              <p className="mt-5 max-w-[46ch] text-base leading-[1.6] text-muted">
                Bring a class, a study group, or the topic that refuses to click.
              </p>
              <Button href="/login" className="mt-8 gap-2">
                Start free
                <ArrowUpRight
                  size={15}
                  weight="bold"
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Button>
            </div>

            <div className="relative min-h-52 overflow-hidden border-t border-line bg-panel md:min-h-0 md:border-l md:border-t-0">
              <div className="absolute inset-0 hairline-grid opacity-70" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="p-6">
                  <p className="data-label text-muted">QUEST RESOLVED</p>
                  <ul className="mt-8 space-y-3">
                    {resolved.map((node, index) => (
                      <motion.li
                        key={node.label}
                        initial={reduce ? false : { opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: duration.swap,
                          delay: reduce ? 0 : index * 0.06,
                          ease: easeMechanical,
                        }}
                        className="flex items-center justify-between gap-3 border border-line bg-void px-3 py-2"
                      >
                        <span className="flex items-center gap-3 text-sm text-ink">
                          <span
                            className={[
                              "flex h-7 w-7 items-center justify-center border",
                              node.state === "done"
                                ? "border-state bg-state text-crush"
                                : "border-signal bg-signal text-crush",
                            ].join(" ")}
                          >
                            {node.state === "done" ? (
                              <Check size={13} weight="bold" />
                            ) : (
                              <span className="h-2 w-2 bg-crush" />
                            )}
                          </span>
                          {node.label}
                        </span>
                        <span
                          className={[
                            "data-label",
                            node.state === "done" ? "text-state" : "text-signal",
                          ].join(" ")}
                        >
                          {node.state === "done" ? "MASTERED" : "NEXT"}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <ProgressionStrip
                  unlockIndex={2}
                  streak={initialQuestState.streak}
                  compact
                  className="relative bg-panel/90"
                />
              </div>
            </div>
          </div>
        </CrtPanel>
      </div>
    </section>
  );
}
