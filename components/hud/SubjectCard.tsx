import Link from "next/link";
import type { SubjectTrack } from "@/lib/demo/subjects";
import { subjectIconFor } from "@/components/hud/subjectIcons";

type SubjectCardProps = {
  track: SubjectTrack;
  live?: boolean;
};

function meterClass(accent: SubjectTrack["accent"]) {
  if (accent === "state") return "matte-meter is-state";
  if (accent === "alert") return "matte-meter is-alert";
  if (accent === "synth") return "matte-meter is-signal";
  return "matte-meter";
}

export function SubjectCard({ track, live = false }: SubjectCardProps) {
  const Icon = subjectIconFor(track.id);

  return (
    <article
      className={[
        "group matte-frame flex flex-col border border-line bg-panel",
        live ? "is-live" : "",
      ].join(" ")}
    >
      <div className="flex items-start gap-3 border-b border-line px-4 py-4">
        <span
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center border planet-spin",
            live
              ? "border-signal/50 text-signal"
              : "border-line text-muted",
          ].join(" ")}
          aria-hidden
        >
          <Icon size={18} weight="bold" />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-base font-medium tracking-[-0.02em] text-ink">
            {track.title}
          </h3>
          <p className="mt-1 truncate text-sm text-muted">{track.mentor}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <span className="data-label text-muted">{track.difficulty}</span>
        <span className="font-mono text-xs text-ink">+{track.xpReward} XP</span>
      </div>

      <div className="flex items-center gap-3 px-4 pb-3">
        <div className={["flex-1", meterClass(track.accent)].join(" ")}>
          <span style={{ transform: `scaleX(${track.progress / 100})` }} />
        </div>
        <span className="shrink-0 font-mono text-xs text-ink">
          {track.progress}%
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line bg-void px-4 py-3">
        <p className="min-w-0 truncate text-sm text-muted">{track.lesson}</p>
        <Link
          href={track.href}
          className="shrink-0 data-label text-signal hover:underline"
        >
          RESUME
        </Link>
      </div>
    </article>
  );
}

export function SubjectGrid({ tracks }: { tracks: SubjectTrack[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {tracks.map((track, index) => (
        <SubjectCard key={track.id} track={track} live={index === 0} />
      ))}
    </div>
  );
}
