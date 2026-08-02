"use client";

import { playerTitles } from "@/lib/demo/titles";
import { useLoadout } from "@/lib/game/loadoutStore";

export function EquippedMeta({ fallbackTitle = "Trailblazer" }: { fallbackTitle?: string }) {
  const { loadout, ready } = useLoadout();
  const title =
    playerTitles.find((t) => t.id === loadout.titleId)?.label ?? fallbackTitle;

  if (!ready) {
    return (
      <p className="text-sm text-muted">
        {fallbackTitle} · Phoenix
      </p>
    );
  }

  return (
    <p className="text-sm text-muted">
      <span className="text-ink">{title}</span>
      <span className="mx-2 text-line">·</span>
      <span className="text-synth-hi">{loadout.guild}</span>
    </p>
  );
}
