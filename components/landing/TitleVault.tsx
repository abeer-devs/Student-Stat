"use client";

import { Check, Compass } from "@phosphor-icons/react";
import { playerTitles } from "@/lib/demo/titles";
import { useLoadout } from "@/lib/game/loadoutStore";
import { rarityBorderClass, rarityLabel, rarityTextClass } from "@/lib/game/rarity";

export function TitleVault() {
  const { loadout, ready, equipTitle } = useLoadout();

  return (
    <section className="border-b border-line nebula-wash">
      <div className="section-shell py-16 md:py-24">
        <p className="data-label text-signal">PLAYER TITLES</p>
        <h2 className="mt-3 max-w-[18ch] font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
          Earn your title.
        </h2>
        <p className="mt-4 max-w-[54ch] text-sm leading-[1.65] text-muted">
          Equip one unlocked title. It sticks on your loadout. Illustrative
          unlocks until school tables ship.
        </p>

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {playerTitles.map((title) => {
            const equipped = ready && loadout.titleId === title.id;
            const locked = !title.unlocked;
            return (
              <li key={title.id}>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => equipTitle(title.id)}
                  className={[
                    "matte-frame flex w-full flex-col items-start gap-3 border bg-panel px-4 py-4 text-left transition-colors duration-150",
                    equipped ? "is-live border-signal" : rarityBorderClass(title.rarity),
                    locked
                      ? "cursor-not-allowed opacity-45"
                      : "hover:bg-panel-raised",
                  ].join(" ")}
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-line text-muted">
                    {equipped ? (
                      <Check size={16} weight="bold" className="text-signal" />
                    ) : (
                      <Compass size={16} weight="bold" />
                    )}
                  </span>
                  <span className="font-display text-base font-medium text-ink">
                    {title.label}
                  </span>
                  <span
                    className={[
                      "data-label",
                      rarityTextClass(title.rarity),
                    ].join(" ")}
                  >
                    {rarityLabel[title.rarity]}
                    {equipped ? " · EQUIPPED" : ""}
                    {locked ? " · LOCKED" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
