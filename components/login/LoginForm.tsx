"use client";

import { useState, type FormEvent } from "react";
import { SpinnerGap } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type Mode = "signin" | "signup";

export function LoginForm() {
  const [mode, setMode] = useState<Mode>("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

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
    setSuccess(false);
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSuccess(true);
  }

  return (
    <div className="w-full max-w-md">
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
              setSuccess(false);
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
          hint={mode === "signup" ? "At least 8 characters." : undefined}
          placeholder="••••••••"
        />

        <Button type="submit" disabled={loading} className="mt-2 w-full">
          {loading ? (
            <>
              <SpinnerGap size={16} className="animate-spin" />
              Working…
            </>
          ) : mode === "signup" ? (
            "Start free"
          ) : (
            "Sign in"
          )}
        </Button>
      </form>

      {success ? (
        <div
          className="mt-4 border border-signal/50 bg-signal/10 px-4 py-3 text-sm text-ink"
          role="status"
        >
          You are on the waitlist. We will email you when your seat opens.
          Thanks for joining Student Stat early.
        </div>
      ) : null}

      <p className="mt-6 text-center text-xs text-muted">
        Early access shell. No account is created yet. Social login is coming soon.
      </p>

      <div className="mt-4 flex justify-center gap-3 opacity-40">
        {["Google", "Apple", "Microsoft"].map((name) => (
          <button
            key={name}
            type="button"
            disabled
            className="rounded-[2px] border border-line px-3 py-1.5 text-xs text-muted"
            title="Coming soon"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
