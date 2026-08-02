"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  useCallback,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { swapTransition } from "@/lib/motion";
import { CrtPanel } from "@/components/ui/CrtPanel";

const roles = [
  {
    id: "student",
    label: "Student",
    headline: "Show up. Level up. Know why it clicked.",
    body: "Daily missions, adaptive practice, and a companion that coaches without spoiling the thinking.",
    metrics: [
      ["NEXT", "Retrieval set"],
      ["STATE", "3 skills active"],
      ["SUPPORT", "Hint ready"],
    ],
    points: ["Personal skill paths", "Rest-day aware streaks", "Exam revision plans"],
  },
  {
    id: "teacher",
    label: "Teacher",
    headline: "See the class. Intervene early. Spend time teaching.",
    body: "Gap detection, careless-mistake signals, and AI-assisted assignment flows in one calm OS.",
    metrics: [
      ["NEXT", "Review 4 gaps"],
      ["STATE", "2 students drifting"],
      ["SUPPORT", "Intervention ready"],
    ],
    points: ["Class mastery maps", "Rubric-ready grading help", "Parent summaries"],
  },
  {
    id: "parent",
    label: "Parent",
    headline: "Clarity without the dashboard overwhelm.",
    body: "Habit trends, strengths, and suggested conversations with privacy-first controls and optional notifications.",
    metrics: [
      ["NEXT", "Weekly summary"],
      ["STATE", "Habit steady"],
      ["SUPPORT", "Conversation prompt"],
    ],
    points: ["Weekly progress stories", "Clear celebrations", "Useful support prompts"],
  },
] as const;

export function Roles() {
  const [active, setActive] = useState<(typeof roles)[number]["id"]>("student");
  const current = roles.find((role) => role.id === active) ?? roles[0];
  const reduce = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = useCallback((index: number) => {
    const next = (index + roles.length) % roles.length;
    setActive(roles[next].id);
    tabRefs.current[next]?.focus();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = roles.findIndex((role) => role.id === active);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusTab(currentIndex + 1);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusTab(currentIndex - 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      focusTab(roles.length - 1);
    }
  };

  return (
    <section className="border-b border-line bg-panel py-20 md:py-28">
      <div className="section-shell">
        <h2 className="max-w-2xl font-display text-[var(--type-h2)] font-medium leading-[1.05] tracking-[-0.035em] text-ink">
          One platform. Three vantage points.
        </h2>

        <div
          className="mt-10 grid max-w-xl grid-cols-3 border-2 border-line"
          role="tablist"
          aria-label="Audience"
          onKeyDown={onKeyDown}
        >
          {roles.map((role, index) => {
            const selected = role.id === active;
            return (
              <button
                key={role.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${baseId}-tab-${role.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${role.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(role.id)}
                className={[
                  "relative border-r border-line px-3 py-3 text-sm font-medium transition-colors duration-150 last:border-r-0",
                  selected
                    ? "bg-ink text-void"
                    : "bg-void text-muted hover:bg-panel-raised hover:text-ink",
                ].join(" ")}
              >
                {role.label}
                <span
                  className={[
                    "absolute inset-x-0 bottom-0 h-px",
                    selected ? "bg-signal" : "bg-transparent",
                  ].join(" ")}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <CrtPanel
            title={`VIEW.${current.label.toUpperCase()}`}
            meta="Illustrative"
          >
            <div
              id={`${baseId}-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${current.id}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -12 }}
                  transition={swapTransition}
                >
                  <div className="grid md:grid-cols-[7fr_5fr]">
                    <div className="p-6 md:p-10">
                      <h3 className="max-w-[22ch] font-display text-[var(--type-h3)] font-medium leading-[1.15] tracking-[-0.025em] text-ink">
                        {current.headline}
                      </h3>
                      <p className="mt-4 max-w-[52ch] text-sm leading-[1.65] text-muted">
                        {current.body}
                      </p>
                      <ul className="mt-8 grid gap-0 border-t border-line sm:grid-cols-3">
                        {current.points.map((point) => (
                          <li
                            key={point}
                            className="border-b border-line py-3 text-sm text-ink sm:border-b-0 sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-r-0"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <dl className="grid border-t border-line md:border-l md:border-t-0">
                      {current.metrics.map(([label, value], index) => (
                        <div
                          key={label}
                          className={[
                            "flex items-center justify-between gap-4 px-6 py-5 md:px-8",
                            index < current.metrics.length - 1
                              ? "border-b border-line"
                              : "",
                          ].join(" ")}
                        >
                          <dt className="data-label text-muted">{label}</dt>
                          <dd
                            className={[
                              "text-right font-mono text-xs",
                              index === 1 ? "text-state" : "text-ink",
                            ].join(" ")}
                          >
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </CrtPanel>
        </div>
      </div>
    </section>
  );
}
