import { PageHeader, Panel } from "@/components/app/PageChrome";
import { topicGaps } from "@/lib/demo/data";

export default function TeacherTopicsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Topic heat"
        body="Where the class is stuck. Percentages are illustrative class signals."
      />

      <div className="grid gap-3">
        {topicGaps.map((topic) => (
          <Panel key={topic.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg font-medium tracking-[-0.02em] text-ink">
                  {topic.label}
                </p>
                <p className="mt-2 max-w-[52ch] text-sm text-muted">{topic.signal}</p>
              </div>
              <p className="font-mono text-2xl text-state">{topic.strugglingPct}%</p>
            </div>
            <div className="pixel-meter mt-4">
              <div style={{ transform: `scaleX(${topic.strugglingPct / 100})` }} />
            </div>
            <p className="mt-2 data-label text-muted">CLASS STRUGGLING</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}
