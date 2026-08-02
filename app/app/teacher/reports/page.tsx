import { PageHeader, Panel } from "@/components/app/PageChrome";
import { demoStudents, topicGaps } from "@/lib/demo/data";

export default function TeacherReportsPage() {
  const atRisk = demoStudents.filter((s) => s.risk !== "steady");
  const topGap = topicGaps[1];

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Parent meeting report"
        body="Printable-style summary for conferences. Illustrative class snapshot."
      />

      <Panel title="Class snapshot">
        <p className="text-sm leading-[1.65] text-ink">
          Period 3 is moving through fractions of a set. {atRisk.length} students
          need watch or risk attention. Primary class gap: {topGap?.label} (
          {topGap?.strugglingPct}% signaling struggle).
        </p>
      </Panel>

      <Panel title="Season cohort health" className="mt-4">
        <p className="text-[12px] font-medium tracking-[0.04em] text-signal">
          Season 1 · Genesis
        </p>
        <p className="mt-3 text-sm leading-[1.65] text-muted">
          Campaign progress for the class — practice consistency and mastery
          climb. Not a personal loot board for teachers.
        </p>
        <div className="matte-meter mt-4 is-signal">
          <span style={{ transform: "scaleX(0.62)" }} />
        </div>
        <p className="mt-2 font-mono text-xs text-ink">62% cohort nodes evidenced</p>
      </Panel>

      <Panel title="Students to discuss" className="mt-4">
        <ul className="space-y-3">
          {atRisk.map((student) => (
            <li key={student.id} className="border border-line bg-void px-3 py-3">
              <div className="flex justify-between gap-3">
                <p className="font-medium text-ink">{student.name}</p>
                <p className="data-label text-alert">{student.risk.toUpperCase()}</p>
              </div>
              <p className="mt-2 text-sm text-muted">
                Node {student.currentNode} · mastery {student.mastery}% · streak{" "}
                {student.streak}D
              </p>
            </li>
          ))}
        </ul>
      </Panel>

      <p className="mt-4 text-xs text-muted">
        Use your browser print dialog for a paper copy. Live export comes later.
      </p>
    </div>
  );
}
