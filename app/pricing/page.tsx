import type { Metadata } from "next";
import { Check } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Early access pricing for Student Stat: Free, Classroom, and Institution.",
};

const tiers = [
  {
    name: "Free",
    price: "$0",
    blurb: "Personal practice and the AI companion basics.",
    featured: false,
    features: [
      "Adaptive practice sessions",
      "XP, streaks, and core badges",
      "Limited daily AI coaching",
      "1 subject path",
    ],
  },
  {
    name: "Classroom",
    price: "$12",
    period: "/ seat / mo",
    blurb: "For teachers running live cohorts with clarity.",
    featured: true,
    features: [
      "Everything in Free",
      "Class mastery maps",
      "Assignment builder + AI assist",
      "Parent summaries",
      "Priority coaching quota",
    ],
  },
  {
    name: "Institution",
    price: "Custom",
    blurb: "District and school-wide rollout with controls.",
    featured: false,
    features: [
      "Everything in Classroom",
      "SSO & roster sync",
      "Benchmarking & exports",
      "Dedicated onboarding",
      "Data residency options",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="border-b border-line">
      <section className="section-shell pb-12 pt-20 lg:pt-28">
        <h1 className="font-display text-[var(--type-hero)] font-medium leading-[1] tracking-[-0.04em] text-ink">
          Simple tiers. Honest pricing.
        </h1>
        <p className="mt-6 max-w-[54ch] text-base leading-[1.6] text-muted">
          Numbers below are early-access placeholders while we finalize
          school partnerships. Founding cohort rates will lock when billing launches.
        </p>
      </section>

      <section className="section-shell grid border border-line md:grid-cols-3">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className={[
              "flex flex-col border-b border-line p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:p-8",
              tier.featured
                ? "bg-panel"
                : "bg-void",
            ].join(" ")}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-semibold text-ink">{tier.name}</h2>
              {tier.featured ? <Badge tone="gold">Recommended</Badge> : null}
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-mono text-3xl text-ink">{tier.price}</span>
              {tier.period ? (
                <span className="text-sm text-muted">{tier.period}</span>
              ) : null}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{tier.blurb}</p>
            <ul className="mt-6 flex flex-1 flex-col gap-2.5">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ink">
                  <Check
                    size={16}
                    weight="bold"
                    className="mt-0.5 shrink-0 text-signal"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <Button
              href="/login"
              variant={tier.featured ? "gold" : "secondary"}
              className="mt-8 w-full"
            >
              Start free
            </Button>
          </article>
        ))}
      </section>
      <div className="h-20" aria-hidden />
    </div>
  );
}
