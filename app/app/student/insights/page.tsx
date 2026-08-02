import { PageHeader, Panel } from "@/components/app/PageChrome";
import { demoSelf } from "@/lib/demo/data";

export default function StudentInsightsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Insights"
        body="Illustrative strengths, gaps, and a recommended next step. Not live AI."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="YOU ARE STRONG AT">
          <ul className="space-y-2">
            {demoSelf.strengths.map((item) => (
              <li key={item} className="border border-line bg-void px-3 py-2 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="WORK ON">
          <ul className="space-y-2">
            {demoSelf.weaknesses.map((item) => (
              <li key={item} className="border border-line bg-void px-3 py-2 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <Panel title="CONFIDENCE">
          <p className="font-mono text-3xl text-ink">{demoSelf.confidence}%</p>
          <p className="mt-2 text-sm text-muted">Self-report plus practice evidence.</p>
        </Panel>
        <Panel title="LEARNING STYLE">
          <p className="font-display text-xl font-medium text-ink">{demoSelf.style}</p>
          <p className="mt-2 text-sm text-muted">Heuristic label for coaching tone.</p>
        </Panel>
        <Panel title="RECOMMENDED NEXT">
          <p className="text-sm leading-[1.6] text-ink">{demoSelf.recommended}</p>
        </Panel>
      </div>
    </div>
  );
}
