"use client";

import { PageHeader, Panel } from "@/components/app/PageChrome";
import { cosmeticSlots } from "@/lib/demo/cosmetics";
import { playerTitles } from "@/lib/demo/titles";
import { useLoadout } from "@/lib/game/loadoutStore";
import type { GuildId } from "@/lib/demo/leaderboards";

const guilds: GuildId[] = ["Phoenix", "Aurora", "Nebula", "Comet"];

export default function StudentLoadoutPage() {
  const { loadout, ready, setGuild } = useLoadout();
  const title =
    playerTitles.find((t) => t.id === loadout.titleId)?.label ?? "Trailblazer";

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Loadout"
        body="Five cosmetic slots. Unlock through learning only — never pay-to-win."
        meta={ready ? "Local store" : "…"}
      />

      <Panel title="Equipped">
        <p className="font-display text-xl font-medium text-ink">
          {title} · {loadout.guild}
        </p>
        <p className="mt-2 text-sm text-muted">
          Title comes from the Titles vault. Guild is illustrative for now.
        </p>
      </Panel>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {cosmeticSlots.map((slot) => (
          <Panel key={slot.id} title={slot.label.toUpperCase()}>
            <p className="font-mono text-sm text-ink">
              {slot.id === "title" ? title : slot.equipped}
            </p>
            <p className="mt-2 text-sm text-muted">{slot.note}</p>
          </Panel>
        ))}
      </div>

      <Panel title="Guild" className="mt-4">
        <div className="flex flex-wrap gap-2">
          {guilds.map((guild) => (
            <button
              key={guild}
              type="button"
              onClick={() => setGuild(guild)}
              className={[
                "border px-3 py-2 data-label",
                loadout.guild === guild
                  ? "border-synth-hi bg-synth-hi/15 text-ink"
                  : "border-line text-muted hover:text-ink",
              ].join(" ")}
            >
              {guild.toUpperCase()}
            </button>
          ))}
        </div>
      </Panel>
    </div>
  );
}
