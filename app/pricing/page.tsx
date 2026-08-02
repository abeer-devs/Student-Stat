import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Choose your Student Stat rank: Cadet, Explorer, or Commander.",
};

const tiers = [
  {
    name: "Cadet",
    price: "$0",
    blurb: "Personal practice and the AI companion basics.",
    featured: false,
    features: [
      "Adaptive practice sessions",
      "XP, streaks, and core badges",
      "Limited daily AI coaching",
      "1 subject galaxy",
    ],
  },
  {
    name: "Explorer",
    price: "$9",
    period: "/ mo",
    blurb: "More galaxies, titles, and parent clarity.",
    featured: true,
    features: [
      "Everything in Cadet",
      "Multi-galaxy paths",
      "Title vault + cosmetics slots",
      "Parent summaries",
      "Priority coaching quota",
    ],
  },
  {
    name: "Commander",
    price: "$19",
    period: "/ mo",
    blurb: "Full cohort tools and season cosmetics.",
    featured: false,
    features: [
      "Everything in Explorer",
      "Class climb transparency tools",
      "Season themes and frames",
      "Benchmarking & exports",
      "Dedicated onboarding",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="border-b border-line">
      <section className="section-shell pb-12 pt-20 lg:pt-28">
        <p className="data-label text-signal">CHOOSE YOUR RANK</p>
        <h1 className="mt-3 font-display text-[var(--type-hero)] font-medium leading-[1] tracking-[-0.04em] text-ink">
          Pricing as progression.
        </h1>
        <p className="mt-6 max-w-[54ch] text-base leading-[1.6] text-muted">
          Numbers below are early-access placeholders. Cosmetics unlock through
          learning — never pay-to-win power. Founding rates lock when billing
          launches.
        </p>
      </section>

      <section className="section-shell grid border border-line md:grid-cols-3">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className={[
              "flex flex-col border-b border-line p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:p-8",
              tier.featured ? "bg-panel" : "bg-void",
            ].join(" ")}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-semibold text-ink">
                {tier.name}
              </h2>
              {tier.featured ? <Badge tone="state">Recommended</Badge> : null}
            </div>
            <p className="mt-4 font-mono text-3xl text-ink">
              {tier.price}
              {tier.period ? (
                <span className="text-base text-muted">{tier.period}</span>
              ) : null}
            </p>
            <p className="mt-3 text-sm leading-[1.55] text-muted">{tier.blurb}</p>
            <ul className="mt-6 flex flex-1 flex-col gap-2">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm text-ink">
                  <Check
                    size={16}
                    weight="bold"
                    className="mt-0.5 shrink-0 text-signal"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <Button href="/login" className="mt-8 w-full">
              Start as {tier.name}
            </Button>
          </article>
        ))}
      </section>
    </div>
  );
}
