"use client";

import { useState, useTransition } from "react";
import { claimDailyMission } from "@/lib/game/actions";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export function LandingMissionClaim() {
  const [note, setNote] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <div className="mt-4">
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (!isSupabaseConfigured()) {
            setNote("Sign in after Supabase setup to claim for real.");
            return;
          }
          start(async () => {
            const result = await claimDailyMission();
            setNote(
              result.ok
                ? `Claimed +${result.reward} XP`
                : result.error ?? "Could not claim",
            );
          });
        }}
        className="border border-line px-3 py-2 text-xs font-semibold text-muted transition-colors hover:border-signal hover:text-signal disabled:opacity-40"
      >
        {pending ? "Claiming…" : "Claim mission XP"}
      </button>
      {note ? (
        <p className="mt-2 font-mono text-[11px] text-state">{note}</p>
      ) : (
        <p className="mt-2 text-[11px] text-muted">
          Needs three tutor clears when signed in. Landing demo stays local until then.
        </p>
      )}
    </div>
  );
}
