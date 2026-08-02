import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { QuestCampaign } from "@/components/landing/QuestCampaign";
import { Roles } from "@/components/landing/Roles";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuestCampaign />
      <Roles />
      <FinalCta />
    </>
  );
}
