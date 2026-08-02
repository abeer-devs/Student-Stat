import Link from "next/link";
import { GameController } from "@phosphor-icons/react/dist/ssr";
import { miniGames } from "@/lib/demo/games";

export function GameCenter() {
  return (
    <section className="border-b border-line nebula-wash">
      <div className="section-shell py-16 md:py-24">
        <p className="data-label text-signal">
          <span className="live-dot mr-2 align-middle" />
          GAME CENTER
        </p>
        <h2 className="mt-3 font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
          Subject drills with XP up front.
        </h2>
        <p className="mt-4 max-w-[54ch] text-sm leading-[1.65] text-muted">
          Cards deep-link into the tutor or path. Engines stay illustrative in
          this build.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {miniGames.map((game, index) => (
            <li key={game.id}>
              <Link
                href={game.href}
                className={[
                  "matte-frame flex h-full flex-col border border-line bg-panel px-4 py-5 transition-colors duration-150 hover:bg-panel-raised",
                  index === 0 ? "is-live" : "",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex h-9 w-9 items-center justify-center border",
                    index === 0
                      ? "border-signal/50 text-signal"
                      : "border-line text-muted",
                  ].join(" ")}
                >
                  <GameController size={18} weight="bold" />
                </span>
                <h3 className="mt-4 font-display text-lg font-medium text-ink">
                  {game.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-[1.55] text-muted">
                  {game.blurb}
                </p>
                <p className="mt-4 font-mono text-sm text-state">
                  +{game.xpReward} XP
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
