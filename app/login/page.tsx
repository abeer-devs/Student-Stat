import type { Metadata } from "next";
import { Check, LockSimple } from "@phosphor-icons/react/dist/ssr";
import { LoginForm } from "@/components/login/LoginForm";

export const metadata: Metadata = {
  title: "Start free",
  description: "Join Student Stat early access. Start free or sign in.",
};

export default function LoginPage() {
  return (
    <div className="border-b border-line">
      <div className="section-shell grid min-h-[calc(100dvh-3.5rem)] md:grid-cols-[5fr_7fr]">
        <div className="flex items-center py-14 pr-0 md:border-r md:border-line md:pr-10 lg:pr-16">
          <div className="w-full">
            <h1 className="font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
              Claim your seat.
            </h1>
            <p className="mt-4 max-w-[38ch] text-sm leading-[1.65] text-muted">
              Start free or sign back in. Early access fills by cohort,
              students and classrooms first.
            </p>
            <div className="mt-10">
              <LoginForm />
            </div>
          </div>
        </div>

        <div className="relative hidden min-h-[560px] overflow-hidden hairline-grid md:block">
          <div className="absolute inset-x-10 top-1/2 -translate-y-1/2 border border-line bg-panel">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="data-label text-muted">YOUR FIRST PATH</span>
              <span className="data-label text-signal">READY</span>
            </div>
            <div className="p-8">
              <div className="flex items-center">
                {[
                  { label: "Profile", state: "done" },
                  { label: "Baseline", state: "active" },
                  { label: "First skill", state: "locked" },
                ].map((item, index) => (
                  <div key={item.label} className="flex min-w-0 flex-1 items-center">
                    <div>
                      <span
                        className={[
                          "flex h-9 w-9 items-center justify-center border",
                          item.state === "done"
                            ? "border-state bg-state text-void"
                            : item.state === "active"
                              ? "border-signal bg-signal text-void"
                              : "border-line bg-panel text-muted",
                        ].join(" ")}
                      >
                        {item.state === "done" ? (
                          <Check size={16} weight="bold" />
                        ) : item.state === "locked" ? (
                          <LockSimple size={15} />
                        ) : (
                          <span className="h-1.5 w-1.5 bg-void" />
                        )}
                      </span>
                      <span className="mt-3 block data-label text-muted">
                        {item.label.toUpperCase()}
                      </span>
                    </div>
                    {index < 2 ? (
                      <span
                        className={[
                          "mb-7 h-px flex-1",
                          index === 0 ? "bg-state" : "bg-line",
                        ].join(" ")}
                      />
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
            <p className="border-t border-line px-4 py-3 text-xs leading-[1.6] text-muted">
              Set up your learning baseline, then Student Stat turns each session
              into a visible path forward.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
