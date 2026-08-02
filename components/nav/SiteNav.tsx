"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/#quest", label: "Quest" },
  { href: "/#product", label: "Product" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const { scrollY } = useScroll();
  const hideCta = pathname === "/login";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const threshold =
      typeof window === "undefined" ? 700 : Math.max(window.innerHeight - 64, 480);
    setPastHero(latest > threshold);
  });

  return (
    <header
      className={[
        "sticky top-0 z-[var(--z-nav)] bg-void/96 transition-[border-color] duration-150",
        "shadow-[inset_0_-1px_0_var(--bezel-lo)]",
        pastHero || open ? "border-b border-line" : "border-b border-transparent",
      ].join(" ")}
    >
      <div className="section-shell flex h-14 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/brand/logo.png"
            alt="Student Stat"
            width={30}
            height={30}
            className="h-[30px] w-[30px] object-contain"
            priority
          />
          <span className="font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-ink">
            Student Stat
          </span>
          <span
            className="hidden border border-line px-1.5 py-0.5 text-[11px] font-medium tracking-[0.06em] text-signal sm:inline"
            aria-hidden
          >
            Ready
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                link.href.startsWith(pathname) && pathname !== "/" ? "page" : undefined
              }
              className="relative py-1 text-[13px] text-muted transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-signal after:transition-transform hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          {!hideCta ? (
            <>
              <Button href="/login" variant="ghost" className="min-h-9 px-3 py-2">
                Log in
              </Button>
              <Button href="/login" className="min-h-9 px-4 py-2">
                Start free
              </Button>
            </>
          ) : (
            <Button href="/" variant="secondary">
              Back home
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-[2px] border border-line p-2 text-ink transition-colors hover:border-signal hover:text-signal"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-panel px-4 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-line py-3 text-sm text-muted transition-colors hover:text-ink"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {!hideCta ? (
              <Button href="/login" className="mt-2 w-full">
                Start free
              </Button>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
