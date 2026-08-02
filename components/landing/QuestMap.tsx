"use client";

import { Check, LockSimple } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import {
  nodeStatus,
  questNodes,
  type QuestState,
} from "@/lib/quest";
import { duration, easeMechanical } from "@/lib/motion";

type QuestMapProps = {
  unlockedThrough: QuestState["unlockedThrough"];
  activeIndex?: number;
  pathProgress?: number;
  className?: string;
};

export function QuestMap({
  unlockedThrough,
  activeIndex,
  pathProgress = 1,
  className = "",
}: QuestMapProps) {
  const reduce = useReducedMotion();
  const focusIndex =
    typeof activeIndex === "number" ? activeIndex : unlockedThrough;

  return (
    <svg
      viewBox="0 0 620 220"
      className={["h-full w-full overflow-visible", className].join(" ")}
      role="img"
      aria-label="Illustrative fractions skill path"
    >
      <path
        d="M48 168 H168 V108 H300 V156 H428 V84 H556 V140"
        fill="none"
        stroke="var(--line)"
        strokeWidth="2"
      />
      <motion.path
        d="M48 168 H168 V108 H300 V156 H428 V84 H556 V140"
        fill="none"
        stroke="var(--state)"
        strokeWidth="2"
        initial={false}
        animate={{
          pathLength: reduce ? chapterPathLength(unlockedThrough) : pathProgress,
        }}
        transition={{ duration: duration.focal, ease: easeMechanical }}
      />

      {questNodes.map((node, index) => {
        const status = nodeStatus(index, unlockedThrough);
        const focused = index === focusIndex;

        return (
          <motion.g
            key={node.id}
            aria-label={`${node.label}, ${status}`}
            initial={false}
            animate={{
              opacity: 1,
              scale: focused ? 1.08 : 1,
            }}
            transition={{ duration: duration.swap, ease: easeMechanical }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          >
            <rect
              x={node.x - 18}
              y={node.y - 18}
              width="36"
              height="36"
              fill={
                status === "mastered"
                  ? "var(--state)"
                  : status === "active"
                    ? "var(--signal)"
                    : "var(--panel)"
              }
              stroke={
                status === "locked"
                  ? "var(--line)"
                  : focused
                    ? "var(--ink)"
                    : "transparent"
              }
              strokeWidth={focused ? 2 : 1}
            />
            {status === "mastered" ? (
              <Check
                x={node.x - 9}
                y={node.y - 9}
                width="18"
                height="18"
                weight="bold"
                color="var(--crush)"
              />
            ) : status === "locked" ? (
              <LockSimple
                x={node.x - 8}
                y={node.y - 8}
                width="16"
                height="16"
                color="var(--muted)"
              />
            ) : (
              <circle cx={node.x} cy={node.y} r="4" fill="var(--crush)" />
            )}
            <text
              x={node.x}
              y={node.y + 34}
              textAnchor="middle"
              fill="var(--muted)"
              fontSize="11"
              fontFamily="var(--font-ibm-plex-mono)"
            >
              {node.label.toUpperCase()}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}

function chapterPathLength(unlockedThrough: number) {
  return Math.min((unlockedThrough + 1) / questNodes.length, 1);
}
