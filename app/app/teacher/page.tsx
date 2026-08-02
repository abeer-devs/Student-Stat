import Link from "next/link";
import { PageHeader, Panel } from "@/components/app/PageChrome";
import { activeSeason } from "@/lib/demo/seasons";
import { demoStudents, type RiskLevel } from "@/lib/demo/data";

const riskTone: Record<RiskLevel, string> = {
  steady: "text-signal",
  watch: "text-state",
  risk: "text-alert",
};

export default function TeacherClassPage() {
  const climb = [...demoStudents].sort(
    (a, b) => b.mastery - a.mastery || b.streak - a.streak,
  );
  const classStreak = Math.round(
    demoStudents.reduce((sum, s) => sum + s.streak, 0) / demoStudents.length,
  );

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Class reach"
        body="Transparency view: where each student has reached on the fractions path."
        meta="Class health"
      />

      <div className="mb-4 grid gap-3 md:grid-cols-3">
        <Panel title="Season">
          <p className="font-display text-lg font-medium text-ink">
            Season 1 · {activeSeason.name}
          </p>
          <p className="mt-2 text-sm text-muted">{activeSeason.tagline}</p>
          <p className="mt-3 flex items-center gap-2 text-[12px] font-medium text-signal">
            <span className="live-dot" aria-hidden />
            Live season
          </p>
        </Panel>
        <Panel title="Class streak">
          <p className="font-mono text-3xl text-ink">{classStreak}D</p>
          <p className="mt-2 text-sm text-muted">
            Mean practice streak across the roster.
          </p>
        </Panel>
        <Panel title="Cohort size">
          <p className="font-mono text-3xl text-ink">{demoStudents.length}</p>
          <p className="mt-2 text-sm text-muted">Illustrative Period 3 roster.</p>
        </Panel>
      </div>

      <Panel title="Class climb">
        <p className="mb-4 text-sm text-muted">
          Ranked by mastery for intervention planning — not a personal loot board.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-line data-label text-muted">
                <th className="py-2 pr-3 font-normal">#</th>
                <th className="py-2 pr-3 font-normal">Student</th>
                <th className="py-2 pr-3 font-normal">Node</th>
                <th className="py-2 pr-3 font-normal">Mastery</th>
                <th className="py-2 pr-3 font-normal">Streak</th>
                <th className="py-2 pr-3 font-normal">Engage</th>
                <th className="py-2 font-normal">Flag</th>
              </tr>
            </thead>
            <tbody>
              {climb.map((student, index) => (
                <tr
                  key={student.id}
                  className="border-b border-line last:border-b-0"
                >
                  <td className="py-3 pr-3 font-mono text-xs text-muted">
                    {index + 1}
                  </td>
                  <td className="py-3 pr-3">
                    <Link
                      href={`/app/teacher/students/${student.id}`}
                      className="font-medium text-ink hover:text-signal"
                    >
                      {student.name}
                    </Link>
                  </td>
                  <td className="py-3 pr-3 font-mono text-xs">
                    {student.currentNode}
                  </td>
                  <td className="py-3 pr-3 font-mono text-xs">
                    {student.mastery}%
                  </td>
                  <td className="py-3 pr-3 font-mono text-xs">
                    {student.streak}D
                  </td>
                  <td className="py-3 pr-3 font-mono text-xs">
                    {student.engagement}%
                  </td>
                  <td
                    className={["py-3 data-label", riskTone[student.risk]].join(
                      " ",
                    )}
                  >
                    {student.risk.toUpperCase()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
