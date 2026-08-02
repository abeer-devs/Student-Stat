import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "@/components/login/LoginForm";
import { CrtPanel } from "@/components/ui/CrtPanel";
import { GameStatBar } from "@/components/game/GameStatBar";
import { VertGauge } from "@/components/hud/VertGauge";
import { crystalsFromXp, QUEST_BASE_XP } from "@/lib/quest";

export const metadata: Metadata = {
  title: "Start free",
  description: "Enter Student Stat as a student, teacher, or parent.",
};

const previewXp = QUEST_BASE_XP;

export default function LoginPage() {
  return (
    <div className="border-b border-line bg-void">
      <div className="section-shell py-8 md:py-10">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-medium tracking-[-0.03em] text-ink md:text-3xl">
              Student Stat
            </p>
            <p className="mt-1 data-label text-muted">MISSION CONTROL</p>
          </div>
          <p className="max-w-[36ch] text-sm leading-[1.6] text-muted">
            Matte CRT loadout. Phosphor accents stay scarce. Sign up seeds
            progress in Supabase.
          </p>
        </header>

        <GameStatBar
          streak={14}
          xp={previewXp}
          crystals={crystalsFromXp(previewXp)}
          rank={23}
          illustrative
          className="mb-6"
        />

        <div className="grid items-stretch gap-4 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
          <aside
            className="hidden gap-4 self-center lg:flex lg:flex-col"
            aria-hidden
          >
            <VertGauge label="XP" level={12} fill={0.72} tone="signal" />
            <VertGauge label="INT" level={9} fill={0.55} tone="state" />
          </aside>

          <CrtPanel title="Sign in" meta="Ready" live>
            <div className="border-b border-line px-4 py-5 md:px-6">
              <p className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-medium tracking-[-0.035em] text-ink">
                Enter the OS.
              </p>
              <p className="mt-2 max-w-[42ch] text-sm leading-[1.65] text-muted">
                The future belongs to explorers who finish the next node, not
                the next glow.
              </p>
            </div>
            <div className="px-4 py-6 md:px-6">
              <Suspense
                fallback={
                  <div
                    className="h-64 border border-line bg-void"
                    aria-hidden
                  />
                }
              >
                <LoginForm />
              </Suspense>
              <p className="mt-6 text-[11px] text-muted">
                Quest session ready when you are.
              </p>
            </div>
          </CrtPanel>

          <aside
            className="hidden gap-4 self-center lg:flex lg:flex-col"
            aria-hidden
          >
            <VertGauge label="STR" level={8} fill={0.48} tone="alert" />
            <VertGauge label="DEX" level={11} fill={0.66} tone="state" />
          </aside>
        </div>

        <footer className="mt-6 border border-line bg-panel px-4 py-4 md:px-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="data-label text-muted">COHORT · SEASON 1</p>
              <p className="mt-1 font-mono text-sm text-ink">
                GENESIS · 82% to next rank
              </p>
            </div>
            <p className="font-mono text-xs text-muted">
              NEXT UNLOCK · Legendary AI Mentor 1/2
            </p>
          </div>
          <div className="matte-meter mt-3 is-signal">
            <span style={{ transform: "scaleX(0.82)" }} />
          </div>
        </footer>
      </div>
    </div>
  );
}
