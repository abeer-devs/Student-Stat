"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SpinnerGap } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  displayNameFromEmail,
  isAppRole,
  roleHome,
  type AppRole,
} from "@/lib/auth/roles";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type Mode = "signin" | "signup";

const roles: { id: AppRole; label: string; hint: string }[] = [
  { id: "student", label: "Student", hint: "Path, tutor, quests" },
  { id: "teacher", label: "Teacher", hint: "Class transparency" },
  { id: "parent", label: "Parent", hint: "Weekly clarity" },
];

export function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const [mode, setMode] = useState<Mode>("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AppRole>("student");
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    form?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const [xpBurst, setXpBurst] = useState(false);
  const [shake, setShake] = useState(false);

  const configError = search.get("error") === "supabase-config";

  function validate() {
    const next: typeof errors = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Enter a valid email address.";
    }
    if (password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErrors({});
    if (!validate()) return;

    if (!isSupabaseConfigured()) {
      setErrors({
        form: "Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local, then restart the dev server.",
      });
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const normalized = email.trim().toLowerCase();

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: normalized,
          password,
          options: {
            data: {
              role,
              display_name: displayNameFromEmail(normalized),
            },
          },
        });
        if (error) {
          setErrors({ form: error.message });
          setLoading(false);
          return;
        }
        if (data.user && !data.session) {
          setErrors({
            form: "Check your email to confirm, or turn off Confirm email in Supabase Auth for local demos.",
          });
          setLoading(false);
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: normalized,
          password,
        });
        if (error) {
          setErrors({ form: error.message });
          setLoading(false);
          return;
        }
      }

      const {
        data: { user },
      } = await supabase.auth.getUser();
      const { data: profile } = user
        ? await supabase
            .from("profiles")
            .select("role")
            .eq("id", user.id)
            .maybeSingle()
        : { data: null };

      const resolved = isAppRole(profile?.role)
        ? profile.role
        : isAppRole(user?.user_metadata?.role)
          ? user.user_metadata.role
          : role;

      const next = search.get("next");
      const dest =
        next && next.startsWith(`/app/${resolved}`)
          ? next
          : roleHome[resolved];

      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduceMotion) {
        setShake(true);
        setXpBurst(true);
        await new Promise((r) => setTimeout(r, 520));
        setShake(false);
      }

      router.push(dest);
      router.refresh();
    } catch (err) {
      setErrors({
        form: err instanceof Error ? err.message : "Sign-in failed.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={["w-full max-w-md", shake ? "auth-shake" : ""].join(" ")}>
      {xpBurst ? (
        <p
          className="mb-4 border border-state/40 bg-state/10 px-3 py-2 font-mono text-sm text-state"
          role="status"
        >
          +250 XP · session armed
        </p>
      ) : null}
      {configError || !isSupabaseConfigured() ? (
        <div
          className="mb-6 border border-alert/50 bg-alert/10 px-4 py-3 text-sm text-ink"
          role="status"
        >
          Supabase is not configured. Copy `.env.local.example` to `.env.local`,
          add your project URL and anon key, run the SQL migration, then restart
          `npm run dev`.
        </div>
      ) : null}

      <div className="mb-8 grid grid-cols-2 border border-line bg-void">
        {(
          [
            ["signup", "Start free"],
            ["signin", "Sign in"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setMode(id);
              setErrors({});
            }}
            className={[
              "border-r border-line py-2.5 text-sm font-medium transition-colors duration-150 last:border-r-0",
              mode === id
                ? "bg-ink text-void"
                : "text-muted hover:bg-panel-raised hover:text-ink",
            ].join(" ")}
          >
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
        {mode === "signup" ? (
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink">Role</legend>
            <div className="grid grid-cols-3 border border-line">
              {roles.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRole(item.id)}
                  className={[
                    "border-r border-line px-2 py-3 text-left last:border-r-0",
                    role === item.id
                      ? "bg-signal text-crush"
                      : "bg-void text-muted hover:text-ink",
                  ].join(" ")}
                >
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.08em] opacity-80">
                    {item.hint}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        ) : null}

        <Input
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          placeholder="you@school.edu"
        />
        <Input
          label="Password"
          type="password"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          hint="At least 8 characters. Stored in Supabase Auth."
          placeholder="••••••••"
        />

        {errors.form ? (
          <p className="text-sm text-alert" role="alert">
            {errors.form}
          </p>
        ) : null}

        <Button type="submit" disabled={loading} className="mt-2 w-full">
          {loading ? (
            <>
              <SpinnerGap size={16} className="animate-spin" />
              Working…
            </>
          ) : mode === "signup" ? (
            "Enter Student Stat"
          ) : (
            "Sign in"
          )}
        </Button>
      </form>
    </div>
  );
}
