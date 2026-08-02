import { Check } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ClaimMissionButton } from "@/components/app/ClaimMissionButton";
import { formatInt } from "@/lib/format";

type LoadoutCardProps = {
  name: string;
  title: string;
  level: number;
  rank: number;
  xp: number;
  xpTarget: number;
  missionTitle: string;
  missionSteps: number;
  missionCompleted: boolean;
  missionReward: number;
  badges: string[];
  projects: string[];
  badgeCount: number;
  badgeTotal: number;
  crystals: number;
};

export function LoadoutCard({
  name,
  title,
  level,
  rank,
  xp,
  xpTarget,
  missionTitle,
  missionSteps,
  missionCompleted,
  missionReward,
  badges,
  projects,
  badgeCount,
  badgeTotal,
  crystals,
}: LoadoutCardProps) {
  const progress = Math.min(xp / xpTarget, 1);

  return (
    <section className="matte-frame is-live hud-scan border border-line bg-panel">
      <div className="flex flex-wrap items-center gap-4 border-b border-line px-4 py-4 md:px-5">
        <span
          className="flex h-12 w-12 items-center justify-center border border-line bg-void font-mono text-sm text-muted"
          aria-hidden
        >
          {name.slice(0, 2).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl font-medium tracking-[-0.02em] text-ink">
            {name}
          </p>
          <p className="mt-1 text-sm text-muted">
            {title} · LVL {level} · #{rank}
          </p>
        </div>
      </div>

      <div className="border-b border-line px-4 py-4 md:px-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="data-label text-muted">XP</p>
          <p className="font-mono text-sm text-ink">
            {formatInt(xp)} / {formatInt(xpTarget)}
          </p>
        </div>
        <div className="matte-meter mt-3 is-state">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>

      <div className="border-b border-line px-4 py-4 md:px-5">
        <p className="data-label text-muted">ACTIVE MISSION</p>
        <p className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-ink">
          {missionTitle}
        </p>
        <div className="mt-3 flex gap-1.5" aria-label="Mission progress">
          {Array.from({ length: 3 }).map((_, index) => {
            const done = index < missionSteps;
            return (
              <span
                key={index}
                className={[
                  "flex h-8 w-8 items-center justify-center border",
                  done
                    ? "border-state bg-state text-crush"
                    : "border-line text-muted",
                ].join(" ")}
              >
                {done ? (
                  <Check size={13} weight="bold" />
                ) : (
                  <span className="font-mono text-[10px]">{index + 1}</span>
                )}
              </span>
            );
          })}
        </div>
        <p className="mt-3 font-mono text-sm text-ink">
          Reward +{missionReward} XP
          {missionCompleted ? " · CLAIMED" : ""}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button href="/app/student/tutor">Open tutor</Button>
          <ClaimMissionButton
            ready={missionSteps >= 3 && !missionCompleted}
            disabled={missionCompleted || missionSteps < 3}
          />
        </div>
      </div>

      <div className="grid gap-0 border-b border-line md:grid-cols-2">
        <div className="border-b border-line px-4 py-4 md:border-b-0 md:border-r md:px-5">
          <p className="data-label text-muted">ACHIEVEMENTS</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {badges.map((badge) => (
              <li
                key={badge}
                className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>
        <div className="px-4 py-4 md:px-5">
          <p className="data-label text-muted">PROJECTS</p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {projects.map((project) => (
              <li
                key={project}
                className="border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
              >
                {project}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-0 sm:grid-cols-4">
        {[
          { label: "BADGES", value: `${badgeCount}/${badgeTotal}` },
          { label: "LEGENDARY", value: "2" },
          { label: "CRYSTALS", value: formatInt(crystals) },
          { label: "RANK", value: `#${rank}` },
        ].map((cell) => (
          <div
            key={cell.label}
            className="border-r border-line px-3 py-3 last:border-r-0 sm:px-4"
          >
            <p className="data-label text-muted">{cell.label}</p>
            <p className="mt-1 font-mono text-sm text-ink">{cell.value}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-line px-4 py-3 md:px-5">
        <Link
          href="/app/student/path"
          className="text-sm text-signal hover:underline"
        >
          Open skill path
        </Link>
      </div>
    </section>
  );
}
