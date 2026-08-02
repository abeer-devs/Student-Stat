import { PageHeader, Panel } from "@/components/app/PageChrome";
import { ProgressionStrip } from "@/components/landing/ProgressionStrip";
import { demoSelf, heatWeek, parentChild } from "@/lib/demo/data";
import { getLinkedChildProgress } from "@/lib/game/actions";
import { heatCellClass, QUEST_TARGET_XP, xpProgress } from "@/lib/quest";
import { formatInt } from "@/lib/format";

export default async function ParentSummaryPage() {
  const linked = await getLinkedChildProgress().catch(() => null);
  const progress = linked?.progress;
  const name =
    linked?.profile?.display_name?.split(" ")[0] ??
    parentChild.name.split(" ")[0];
  const streak = progress?.streak_days ?? parentChild.streak;
  const mastery = progress
    ? Math.min(99, 40 + progress.unlocked_through * 18)
    : parentChild.mastery;
  const unlocked = progress?.unlocked_through ?? parentChild.unlockedThrough;
  const xp = progress?.xp ?? demoSelf.xp;

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title={`${name} this week`}
        body={
          linked
            ? "Reading linked child progress from Supabase."
            : "No parent_link row yet. Showing illustrative fallback. Add a parent_links row in Supabase to bind accounts."
        }
        meta={linked ? "Linked" : "Fallback"}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Streak">
          <p className="font-mono text-3xl text-ink">{streak}D</p>
        </Panel>
        <Panel title="Mastery">
          <p className="font-mono text-3xl text-ink">{mastery}%</p>
        </Panel>
        <Panel title="Focus">
          <p className="text-sm leading-[1.6] text-ink">{demoSelf.focus}</p>
        </Panel>
      </div>

      <Panel title="Wins" className="mt-4">
        <ul className="space-y-2">
          {demoSelf.wins.map((win) => (
            <li
              key={win}
              className="border border-line bg-void px-3 py-2 text-sm text-ink"
            >
              {win}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Habit" className="mt-4">
        <div className="flex gap-1" aria-hidden>
          {heatWeek.map((level, index) => (
            <span
              key={index}
              className={["h-8 flex-1 border", heatCellClass(level)].join(" ")}
            />
          ))}
        </div>
      </Panel>

      <div className="mt-4 border border-line bg-panel">
        <ProgressionStrip
          unlockIndex={unlocked}
          streak={streak}
          compact
          xpLabel={`${formatInt(xp)} / ${formatInt(QUEST_TARGET_XP)} XP`}
          progress={xpProgress(xp)}
        />
      </div>
    </div>
  );
}
