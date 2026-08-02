import { PageHeader, Panel } from "@/components/app/PageChrome";
import { GameStatBar } from "@/components/game/GameStatBar";
import { EquippedMeta } from "@/components/hud/EquippedMeta";
import { LoadoutCard } from "@/components/hud/LoadoutCard";
import { VertGauge } from "@/components/hud/VertGauge";
import {
  BADGE_COLLECTED,
  BADGE_TOTAL,
} from "@/lib/demo/achievementsCatalog";
import { dailyMission, heatWeek } from "@/lib/demo/data";
import { getMissionProgress, getStudentProgress } from "@/lib/game/actions";
import { crystalsFromXp, heatCellClass, QUEST_TARGET_XP } from "@/lib/quest";

export default async function StudentHomePage() {
  const progressRow = await getStudentProgress().catch(() => null);
  const mission = await getMissionProgress().catch(() => null);

  const xp = progressRow?.xp ?? 1580;
  const streak = progressRow?.streak_days ?? 14;
  const level = progressRow?.level ?? 12;
  const steps = mission?.steps_done ?? 2;
  const completed = mission?.completed ?? false;
  const crystals = crystalsFromXp(xp);
  const rank = Math.max(8, 40 - level);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Mission control."
        body="Matte loadout first. Phosphor and synth only on meters, LIVE, and streak."
        meta={progressRow ? "Synced" : "Local fallback"}
      />

      <div className="mb-4 border border-line bg-panel px-4 py-3">
        <p className="data-label text-muted">EQUIPPED</p>
        <div className="mt-2">
          <EquippedMeta />
        </div>
      </div>

      <GameStatBar
        streak={streak}
        xp={xp}
        crystals={crystals}
        rank={rank}
        className="mb-4"
      />

      <div className="grid items-start gap-4 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
        <aside
          className="hidden gap-3 self-stretch lg:flex lg:flex-col lg:justify-center"
          aria-hidden
        >
          <VertGauge label="XP" level={level} fill={xp / QUEST_TARGET_XP} />
          <VertGauge label="INT" level={9} fill={0.58} tone="state" />
          <VertGauge label="WIS" level={7} fill={0.42} tone="alert" />
        </aside>

        <LoadoutCard
          name={progressRow ? "Operator" : "Nova_Explorer"}
          title="Trailblazer"
          level={level}
          rank={rank}
          xp={xp}
          xpTarget={QUEST_TARGET_XP}
          missionTitle={dailyMission.title}
          missionSteps={steps}
          missionCompleted={completed}
          missionReward={dailyMission.reward}
          badges={["Quick Learner", "Speed Solver", "Streak Hold"]}
          projects={["Fractions Lab", "Retrieval Set"]}
          badgeCount={BADGE_COLLECTED}
          badgeTotal={BADGE_TOTAL}
          crystals={crystals}
        />

        <aside
          className="hidden gap-3 self-stretch lg:flex lg:flex-col lg:justify-center"
          aria-hidden
        >
          <VertGauge label="STR" level={8} fill={0.5} tone="alert" />
          <VertGauge label="DEX" level={11} fill={0.7} tone="state" />
          <VertGauge label="LCK" level={6} fill={0.35} />
        </aside>
      </div>

      <Panel title="14-day heat" className="mt-4">
        <div className="flex gap-1" aria-hidden>
          {heatWeek.map((levelCell, index) => (
            <span
              key={index}
              className={["h-8 flex-1 border", heatCellClass(levelCell)].join(
                " ",
              )}
            />
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Streak {streak}D · Level {level}
        </p>
      </Panel>
    </div>
  );
}
