import { PageHeader, Panel } from "@/components/app/PageChrome";
import { GalaxyGrid } from "@/components/landing/GalaxyGrid";
import { QuestMap } from "@/components/landing/QuestMap";
import { campaignChapters, demoSelf, masteryBars, questNodes } from "@/lib/demo/data";

export default function StudentPathPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Skill path"
        body="Subject tracks first. Fractions map remains the live evidence track."
        meta="Illustrative catalog"
      />

      <div className="-mx-4 mb-4 border border-line md:mx-0">
        <GalaxyGrid heading={false} />
      </div>

      <Panel title="FRACTIONS MAP">
        <div className="h-[180px] hairline-grid p-2 md:h-[220px]">
          <QuestMap
            unlockedThrough={demoSelf.unlockedThrough}
            pathProgress={(demoSelf.unlockedThrough + 1) / questNodes.length}
          />
        </div>
      </Panel>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {masteryBars.map((bar) => (
          <Panel key={bar.id} title={bar.label.toUpperCase()}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-mono text-2xl text-ink">{bar.mastery}%</p>
              <p className="data-label text-state">
                {bar.delta > 0 ? `+${bar.delta}% WEEK` : "HOLD"}
              </p>
            </div>
            <div className="matte-meter mt-3">
              <span style={{ transform: `scaleX(${bar.mastery / 100})` }} />
            </div>
          </Panel>
        ))}
      </div>

      <ul className="mt-4 border border-line bg-panel">
        {campaignChapters.map((chapter, index) => (
          <li
            key={chapter.id}
            className="border-b border-line px-4 py-4 last:border-b-0 md:px-5"
          >
            <p className="data-label text-muted">
              CHAPTER {String(index + 1).padStart(2, "0")} · {chapter.nodeId}
            </p>
            <p className="mt-2 font-display text-lg font-medium tracking-[-0.02em] text-ink">
              {chapter.title}
            </p>
            <p className="mt-2 max-w-[60ch] text-sm leading-[1.6] text-muted">
              {chapter.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
