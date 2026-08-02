import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why Student Stat exists: learning science, motivation design, and a calmer classroom system.",
};

const pillars = [
  {
    title: "Retrieval practice",
    body: "Pulling knowledge out beats re-reading. Practice is designed to make recall the default move.",
  },
  {
    title: "Spaced repetition",
    body: "Concepts return right before they fade, so memory consolidates without cramming.",
  },
  {
    title: "Mastery learning",
    body: "Advance when you’re ready. Gaps surface early; confidence is earned, not assumed.",
  },
];

export default function AboutPage() {
  return (
    <div className="border-b border-line">
      <section className="section-shell pb-20 pt-20 lg:pb-28 lg:pt-28">
        <h1 className="max-w-[18ch] font-display text-[var(--type-hero)] font-medium leading-[1] tracking-[-0.04em] text-ink">
          Learning should feel like progression, not pressure.
        </h1>
        <p className="mt-8 max-w-[62ch] text-lg leading-[1.65] text-muted">
          Student Stat started from a simple frustration: most edtech either
          quizzes without teaching, or entertains without building understanding.
          We built a companion that does both, with the calm of a great school
          and the pull of a great game.
        </p>
      </section>

      <section className="border-t border-line bg-panel">
        <div className="section-shell py-20">
          <h2 className="font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
            Grounded in how people actually learn.
          </h2>
          <div className="mt-12 grid border border-line md:grid-cols-[1.2fr_1fr_1fr]">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="border-b border-line p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:p-8"
              >
                <h3 className="text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-muted">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell py-20">
        <h2 className="font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
          Who it’s for
        </h2>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted">
          Students who want momentum. Teachers who need signal, not dashboards
          full of noise. Parents who want the story of progress without living
          inside an app. Student Stat is built as a shared operating system for
          that triangle, with privacy and clarity first.
        </p>
      </section>
    </div>
  );
}
