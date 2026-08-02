import { type ReactNode } from "react";

type Tone = "teal" | "state" | "magenta" | "muted" | "gold";

const tones: Record<Tone, string> = {
  teal: "bg-signal/10 text-signal border-signal/45",
  state: "bg-state/10 text-state border-state/45",
  magenta: "bg-alert/10 text-alert border-alert/45",
  muted: "bg-panel text-muted border-line",
  /** @deprecated amber metaphor — same as `state` */
  gold: "bg-state/10 text-state border-state/45",
};

export function Badge({
  children,
  tone = "muted",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-0.5",
        "font-mono text-[11px] font-medium tracking-[0.06em]",
        tones[tone],
      ].join(" ")}
    >
      {children}
    </span>
  );
}
