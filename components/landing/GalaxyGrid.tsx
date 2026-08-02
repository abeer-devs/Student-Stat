import { SubjectGrid } from "@/components/hud/SubjectCard";
import { subjectTracks } from "@/lib/demo/subjects";

export function GalaxyGrid({
  heading = true,
}: {
  heading?: boolean;
}) {
  return (
    <section className="border-b border-line nebula-wash">
      <div className="section-shell py-16 md:py-24">
        {heading ? (
          <>
            <p className="data-label text-signal">
              <span className="live-dot mr-2 align-middle" />
              SUBJECT TRACKS
            </p>
            <h2 className="mt-3 font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
              Eleven subject tracks.
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-[1.65] text-muted">
              Matte HUD cards with Phosphor marks. One meter accent. Resume into
              the live tutor path.
            </p>
          </>
        ) : null}

        <div className={heading ? "mt-10" : ""}>
          <SubjectGrid tracks={subjectTracks} />
        </div>
      </div>
    </section>
  );
}
