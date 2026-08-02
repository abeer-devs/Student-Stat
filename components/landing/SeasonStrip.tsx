"use client";

import { activeSeason, seasons } from "@/lib/demo/seasons";

const accentText = {
  signal: "text-phosphor-lit",
  state: "text-state",
  synth: "text-signal",
  alert: "text-alert",
} as const;

export function SeasonStrip() {
  return (
    <section className="border-b border-line nebula-wash">
      <div className="section-shell py-16 md:py-24">
        <p className="data-label text-signal">SEASONS</p>
        <h2 className="mt-3 font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
          {activeSeason.name} is live.
        </h2>
        <p className="mt-4 max-w-[54ch] text-sm leading-[1.65] text-muted">
          {activeSeason.tagline} Rewards stay earned — titles, badges, themes,
          XP boosts.
        </p>

        <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {seasons.map((season) => (
            <article
              key={season.id}
              className={[
                "border border-line bg-panel px-4 py-5",
                season.status === "active" ? "matte-frame is-live" : "",
              ].join(" ")}
            >
              <p className={["data-label", accentText[season.accent]].join(" ")}>
                {season.status === "active" ? "ACTIVE" : "UPCOMING"}
              </p>
              <h3 className="mt-2 font-display text-xl font-medium text-ink">
                {season.name}
              </h3>
              <p className="mt-2 text-sm leading-[1.55] text-muted">
                {season.tagline}
              </p>
              <ul className="mt-4 space-y-1">
                {season.rewards.map((reward) => (
                  <li key={reward} className="font-mono text-[11px] text-ink">
                    · {reward}
                  </li>
                ))}
              </ul>
              {season.status === "active" ? (
                <a
                  href="#leaderboards"
                  className="mt-5 inline-block border border-signal bg-signal px-3 py-2 data-label text-crush"
                >
                  DEPLOY
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
