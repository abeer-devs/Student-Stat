"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { List, SignOut, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { isAppRole, type AppRole } from "@/lib/auth/roles";
import { signOutAction } from "@/lib/game/actions";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const navByRole: Record<AppRole, { href: string; label: string }[]> = {
  student: [
    { href: "/app/student", label: "Home" },
    { href: "/app/student/path", label: "Path" },
    { href: "/app/student/tutor", label: "Tutor" },
    { href: "/app/student/ranks", label: "Ranks" },
    { href: "/app/student/titles", label: "Titles" },
    { href: "/app/student/games", label: "Games" },
    { href: "/app/student/quests", label: "Quests" },
    { href: "/app/student/insights", label: "Insights" },
    { href: "/app/student/loadout", label: "Loadout" },
  ],
  teacher: [
    { href: "/app/teacher", label: "Class" },
    { href: "/app/teacher/topics", label: "Topics" },
    { href: "/app/teacher/interventions", label: "Interventions" },
    { href: "/app/teacher/reports", label: "Reports" },
  ],
  parent: [
    { href: "/app/parent", label: "Summary" },
    { href: "/app/parent/progress", label: "Progress" },
    { href: "/app/parent/talk", label: "Talk" },
    { href: "/app/parent/privacy", label: "Privacy" },
  ],
};

export function ProductShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [name, setName] = useState("…");
  const [role, setRole] = useState<AppRole>("student");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = createClient();
    void (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name, role")
        .eq("id", user.id)
        .maybeSingle();
      if (profile?.display_name) setName(profile.display_name);
      if (isAppRole(profile?.role)) setRole(profile.role);
      else if (isAppRole(user.user_metadata?.role)) {
        setRole(user.user_metadata.role);
      }
    })();
  }, [pathname]);

  const links = navByRole[role];
  const chrome = role === "student" ? "play" : "soft";
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);

  async function signOut() {
    if (isSupabaseConfigured()) {
      await signOutAction();
    }
    router.push("/");
    router.refresh();
  }

  return (
    <div className="min-h-[100dvh] bg-void text-ink" data-chrome={chrome}>
      <header className="sticky top-0 z-[var(--z-nav)] border-b border-line bg-void/96">
        <div className="flex h-14 items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Link href={`/app/${role}`} className="flex items-center gap-2.5">
              <Image
                src="/brand/logo.png"
                alt="Student Stat"
                width={28}
                height={28}
                className="h-7 w-7 object-contain"
              />
              <span className="font-mono text-[12px] font-medium uppercase tracking-[0.08em]">
                Student Stat
              </span>
            </Link>
            <span className="hidden items-center gap-1.5 border border-line px-1.5 py-0.5 text-[11px] tracking-[0.06em] text-muted sm:inline-flex">
              {chrome === "play" ? (
                <span className="live-dot" aria-hidden />
              ) : null}
              {roleLabel}
            </span>
          </div>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="App">
            {links.map((link) => {
              const active =
                link.href === `/app/${role}`
                  ? pathname === link.href
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "text-[13px] transition-colors",
                    active ? "text-ink" : "text-muted hover:text-ink",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <span className="hidden max-w-[10rem] truncate font-mono text-[11px] text-muted md:inline">
              {name}
            </span>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex min-h-9 items-center gap-1.5 border border-line px-2.5 text-xs text-muted hover:border-signal hover:text-signal"
            >
              <SignOut size={14} weight="bold" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center border border-line p-2 lg:hidden"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>

        {open ? (
          <nav
            className="border-t border-line bg-panel px-4 py-3 lg:hidden"
            aria-label="Mobile app"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-3 text-sm text-muted hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </header>
      <main className="px-4 py-6 md:px-6 md:py-8">{children}</main>
    </div>
  );
}
