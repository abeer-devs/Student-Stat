"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { claimDailyMission } from "@/lib/game/actions";

export function ClaimMissionButton({
  ready,
  disabled,
}: {
  ready: boolean;
  disabled: boolean;
}) {
  const [message, setMessage] = useState<string | null>(null);
  const [pending, start] = useTransition();

  return (
    <div>
      <Button
        type="button"
        variant="secondary"
        disabled={disabled || pending}
        onClick={() => {
          start(async () => {
            const result = await claimDailyMission();
            setMessage(
              result.ok
                ? `Claimed +${result.reward} XP`
                : result.error ?? "Could not claim",
            );
          });
        }}
      >
        {pending ? "Claiming…" : ready ? "Claim reward" : "Claim locked"}
      </Button>
      {message ? (
        <p className="mt-2 font-mono text-[11px] text-signal">{message}</p>
      ) : null}
    </div>
  );
}
