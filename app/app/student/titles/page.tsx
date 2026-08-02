import { PageHeader } from "@/components/app/PageChrome";
import { TitleVault } from "@/components/landing/TitleVault";

export default function StudentTitlesPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Titles"
        body="Equip an unlocked title. It syncs to local loadout across landing and app."
      />
      <div className="-mx-4 border border-line md:mx-0">
        <TitleVault />
      </div>
    </div>
  );
}
