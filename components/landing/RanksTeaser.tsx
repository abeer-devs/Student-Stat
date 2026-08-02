import Link from "next/link";
import { Button } from "@/components/ui/Button";

const ranks = [
  {
    id: "cadet",
    name: "Cadet",
    price: "$0",
    blurb: "Free path. Core XP, streaks, one galaxy.",
  },
  {
    id: "explorer",
    name: "Explorer",
    price: "$9/mo",
    blurb: "More galaxies, titles, and parent clarity.",
    featured: true,
  },
  {
    id: "commander",
    name: "Commander",
    price: "$19/mo",
    blurb: "Full cosmetics, cohort tools, priority coaching.",
  },
];

export function RanksTeaser() {
  return (
    <section className="border-b border-line nebula-wash">
      <div className="section-shell py-16 md:py-24">
        <p className="data-label text-signal">CHOOSE YOUR RANK</p>
        <h2 className="mt-3 font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
          Pricing as progression.
        </h2>
        <p className="mt-4 max-w-[54ch] text-sm leading-[1.65] text-muted">
          Early-access placeholders. Cosmetics unlock through learning — never
          pay-to-win power.
        </p>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {ranks.map((rank) => (
            <article
              key={rank.id}
              className={[
                "border border-line px-5 py-6",
                rank.featured ? "bg-panel matte-frame is-live" : "bg-void",
              ].join(" ")}
            >
              <p className="font-display text-xl font-medium text-ink">
                {rank.name}
              </p>
              <p className="mt-2 font-mono text-lg text-state">{rank.price}</p>
              <p className="mt-3 text-sm leading-[1.55] text-muted">{rank.blurb}</p>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/pricing" className="gap-2">
            View ranks
          </Button>
          <Link
            href="/login"
            className="ml-4 text-sm text-signal hover:underline"
          >
            Start free
          </Link>
        </div>
      </div>
    </section>
  );
}
