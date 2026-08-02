import Link from "next/link";
import { type ComponentProps, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";

const variants: Record<Variant, string> = {
  primary:
    "border-signal bg-signal text-crush hover:bg-ink hover:border-ink hover:text-void",
  secondary:
    "border-line bg-transparent text-ink hover:border-signal hover:text-signal",
  ghost:
    "border-transparent bg-transparent text-muted hover:text-ink hover:border-line",
  gold: "border-state bg-state text-crush hover:bg-ink hover:border-ink hover:text-void",
};

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
} & Omit<ComponentProps<"button">, "className">;

export function Button({
  children,
  variant = "primary",
  className = "",
  href,
  ...props
}: ButtonProps) {
  const classes = [
    "group inline-flex min-h-10 items-center justify-center gap-2 rounded-[2px] border px-5 py-2.5",
    "text-sm font-semibold tracking-[-0.01em] whitespace-nowrap",
    "transition-[background-color,color,border-color] duration-150 ease-[var(--ease-mechanical)]",
    "active:translate-y-px disabled:pointer-events-none disabled:opacity-45",
    variants[variant],
    className,
  ].join(" ");

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
