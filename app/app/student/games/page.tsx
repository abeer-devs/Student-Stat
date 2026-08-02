import { PageHeader } from "@/components/app/PageChrome";
import { GameCenter } from "@/components/landing/GameCenter";

export default function StudentGamesPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Games"
        body="Subject drills deep-link to tutor or path. XP is shown up front."
        meta="Illustrative engines"
      />
      <div className="-mx-4 border border-line md:mx-0">
        <GameCenter />
      </div>
    </div>
  );
}
