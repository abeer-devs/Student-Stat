import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, Panel } from "@/components/app/PageChrome";
import { QuestMap } from "@/components/landing/QuestMap";
import { demoStudents, questNodes } from "@/lib/demo/data";

export default async function TeacherStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const student = demoStudents.find((row) => row.id === id);
  if (!student) notFound();

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title={student.name}
        body="Trajectory, error mix, and current path node. Illustrative profile."
        meta={student.risk.toUpperCase()}
      />

      <p className="mb-4">
        <Link href="/app/teacher" className="text-sm text-signal hover:underline">
          Back to class
        </Link>
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="MASTERY">
          <p className="font-mono text-3xl text-ink">{student.mastery}%</p>
        </Panel>
        <Panel title="CONFIDENCE">
          <p className="font-mono text-3xl text-ink">{student.confidence}%</p>
        </Panel>
        <Panel title="ENGAGEMENT">
          <p className="font-mono text-3xl text-ink">{student.engagement}%</p>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Panel title="ERROR MIX">
          {(
            [
              ["Concept", student.errorMix.concept],
              ["Careless", student.errorMix.careless],
              ["Retention", student.errorMix.retention],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="mb-3 last:mb-0">
              <div className="flex justify-between data-label text-muted">
                <span>{label.toUpperCase()}</span>
                <span>{value}%</span>
              </div>
              <div className="pixel-meter mt-2">
                <div style={{ transform: `scaleX(${value / 100})` }} />
              </div>
            </div>
          ))}
        </Panel>
        <Panel title="PATH">
          <div className="h-[160px] hairline-grid">
            <QuestMap
              unlockedThrough={student.unlockedThrough}
              pathProgress={(student.unlockedThrough + 1) / questNodes.length}
            />
          </div>
          <p className="mt-3 font-mono text-sm text-ink">
            Current node: {student.currentNode}
          </p>
        </Panel>
      </div>
    </div>
  );
}
