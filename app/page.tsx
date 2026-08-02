import { BootOverlay } from "@/components/landing/BootOverlay";
import { Hero } from "@/components/landing/Hero";
import { QuestCampaign } from "@/components/landing/QuestCampaign";
import { TitleVault } from "@/components/landing/TitleVault";
import { AchievementBay } from "@/components/landing/AchievementBay";
import { SeasonStrip } from "@/components/landing/SeasonStrip";
import { LeaderboardTabs } from "@/components/landing/LeaderboardTabs";
import { GameCenter } from "@/components/landing/GameCenter";
import { GalaxyGrid } from "@/components/landing/GalaxyGrid";
import { Roles } from "@/components/landing/Roles";
import { RanksTeaser } from "@/components/landing/RanksTeaser";
import { FinalCta } from "@/components/landing/FinalCta";

export default function HomePage() {
  return (
    <>
      <BootOverlay />
      <Hero />
      <QuestCampaign />
      <TitleVault />
      <AchievementBay />
      <SeasonStrip />
      <LeaderboardTabs />
      <GameCenter />
      <GalaxyGrid />
      <Roles />
      <RanksTeaser />
      <FinalCta />
    </>
  );
}
