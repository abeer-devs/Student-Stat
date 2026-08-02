import { PageHeader, Panel } from "@/components/app/PageChrome";
import { AchievementBay } from "@/components/landing/AchievementBay";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { chapterLoot, dailyMission, demoSelf } from "@/lib/demo/data";
import {
  BADGE_COLLECTED,
  BADGE_TOTAL,
} from "@/lib/demo/achievementsCatalog";

export default function StudentQuestsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Quests"
        body="Missions and badges tied to learning evidence. Filter the bay by category."
        meta={`${BADGE_COLLECTED} / ${BADGE_TOTAL} BADGES`}
      />

      <Panel title="ACTIVE MISSION">
        <p className="font-display text-xl font-medium text-ink">
          {dailyMission.title}
        </p>
        <p className="mt-2 font-mono text-sm text-state">
          +{dailyMission.reward} XP
        </p>
        <div className="mt-4 flex gap-1.5">
          {dailyMission.progress.map((done, index) => (
            <span
              key={index}
              className={[
                "flex h-8 w-8 items-center justify-center border",
                done
                  ? "border-state bg-state text-crush"
                  : "border-line text-muted",
              ].join(" ")}
            >
              {done ? <Check size={13} weight="bold" /> : index + 1}
            </span>
          ))}
        </div>
      </Panel>

      <Panel title="LOOT" className="mt-4">
        <ul className="flex flex-wrap gap-2">
          {chapterLoot.map((item, index) => {
            const earned = demoSelf.unlockedThrough >= index;
            return (
              <li
                key={item.id}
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
      </Panel>

      <div className="mt-4 -mx-4 border border-line md:mx-0">
        <AchievementBay />
      </div>
    </div>
  );
}
