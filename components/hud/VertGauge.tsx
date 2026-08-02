type VertGaugeProps = {
  label: string;
  level: number;
  fill?: number;
  tone?: "signal" | "state" | "alert";
  className?: string;
};

/** Thin matte attribute column — fill is the only accent. */
export function VertGauge({
  label,
  level,
  fill = 0.65,
  tone = "signal",
  className = "",
}: VertGaugeProps) {
  const clamped = Math.min(Math.max(fill, 0.08), 1);
  return (
    <div className={["vert-gauge", className].join(" ")}>
      <span className="data-label text-muted">{label}</span>
      <div className="vert-gauge-track" aria-hidden>
        <div
          className={[
            "vert-gauge-fill",
            tone === "state" ? "is-state" : "",
            tone === "alert" ? "is-alert" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          style={{ height: `${clamped * 100}%` }}
        />
      </div>
      <span className="font-mono text-[10px] text-ink">{level}</span>
    </div>
  );
}
