import { type ReactNode } from "react";

export function PageHeader({
  title,
  body,
  meta = "Illustrative",
}: {
  title: string;
  body: string;
  meta?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-medium tracking-[-0.03em] text-ink md:text-[1.75rem]">
          {title}
        </h1>
        <p className="mt-2 max-w-[58ch] text-sm leading-[1.6] text-muted">{body}</p>
      </div>
      <span className="text-[11px] font-medium tracking-[0.04em] text-state">{meta}</span>
    </div>
  );
}

export function Panel({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={[
        "overflow-hidden rounded-[var(--radius-md)] border border-line bg-panel",
        className,
      ].join(" ")}
    >
      {title ? (
        <div className="border-b border-line px-4 py-3 text-[12px] font-medium tracking-[0.02em] text-muted">
          {title}
        </div>
      ) : null}
      <div className="p-4 md:p-5">{children}</div>
    </section>
  );
}
