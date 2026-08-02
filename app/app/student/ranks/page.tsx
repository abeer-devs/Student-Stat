import { PageHeader } from "@/components/app/PageChrome";
import { LeaderboardTabs } from "@/components/landing/LeaderboardTabs";

export default function StudentRanksPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Ranks"
        body="Illustrative boards until school sync ships. Climb with evidence, not cosmetics."
        meta="Illustrative"
      />
      <div className="border border-line bg-panel">
        <LeaderboardTabs compact />
      </div>
    </div>
  );
}
