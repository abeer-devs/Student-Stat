import { type ReactNode } from "react";

type CrtPanelProps = {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
  live?: boolean;
};

/** Matte study instrument. `live` enables play chrome (scan) even under soft shells. */
export function CrtPanel({
  title,
  meta,
  children,
  className = "",
  live = false,
}: CrtPanelProps) {
  return (
    <div
      className={["crt-shell", className].join(" ")}
      data-chrome={live ? "play" : undefined}
    >
      <span className="crt-screw crt-screw-tl" aria-hidden />
      <span className="crt-screw crt-screw-tr" aria-hidden />
      <span className="crt-screw crt-screw-bl" aria-hidden />
      <span className="crt-screw crt-screw-br" aria-hidden />
      <span className="crt-bracket crt-bracket-tl" aria-hidden />
      <span className="crt-bracket crt-bracket-tr" aria-hidden />
      <span className="crt-bracket crt-bracket-bl" aria-hidden />
      <span className="crt-bracket crt-bracket-br" aria-hidden />
      <div className={["crt-screen", live ? "hud-scan" : ""].join(" ")}>
        <div className="terminal-bar relative z-[3]">
          <div className="flex min-w-0 items-center gap-3">
            <div className="terminal-dots" aria-hidden>
              <span />
              <span />
              <span />
            </div>
            <p className="truncate data-label text-signal">{title}</p>
          </div>
          {meta ? (
            <p className="shrink-0 data-label text-muted">
              {live ? (
                <span className="live-dot mr-2 align-middle" />
              ) : null}
              {meta}
            </p>
          ) : null}
        </div>
        <div className="relative z-[1]">{children}</div>
      </div>
      <div className="crt-lip" aria-hidden>
        <span className="data-label text-muted">Study instrument</span>
        <span className="crt-led" />
        <span className="data-label text-signal">{live ? "Live" : "Ready"}</span>
      </div>
    </div>
  );
}
