import { PageHeader, Panel } from "@/components/app/PageChrome";
import { masteryBars } from "@/lib/demo/data";

export default function ParentProgressPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Progress"
        body="Topic mastery with week-over-week change. Illustrative bars only."
      />

      <div className="grid gap-3">
        {masteryBars.map((bar) => (
          <Panel key={bar.id} title={bar.label.toUpperCase()}>
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-mono text-2xl text-ink">{bar.mastery}%</p>
              <p className="data-label text-state">
                {bar.delta > 0 ? `+${bar.delta}% THIS WEEK` : "STABLE"}
              </p>
            </div>
            <div className="pixel-meter mt-3">
              <div style={{ transform: `scaleX(${bar.mastery / 100})` }} />
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
