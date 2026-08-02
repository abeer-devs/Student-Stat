"use client";

import { useMemo, useState } from "react";
import {
  achievementCategories,
  achievementsCatalog,
  type AchievementCategory,
} from "@/lib/demo/achievementsCatalog";
import { rarityBorderClass, rarityLabel, rarityTextClass } from "@/lib/game/rarity";

export function AchievementBay() {
  const [filter, setFilter] = useState<AchievementCategory | "All">("All");

  const items = useMemo(() => {
    if (filter === "All") return achievementsCatalog;
    return achievementsCatalog.filter((a) => a.category === filter);
  }, [filter]);

  return (
    <section className="border-b border-line nebula-wash">
      <div className="section-shell py-16 md:py-24">
        <p className="data-label text-signal">ACHIEVEMENT BAY</p>
        <h2 className="mt-3 font-display text-[var(--type-h2)] font-medium tracking-[-0.035em] text-ink">
          Badges with evidence.
        </h2>
        <p className="mt-4 max-w-[54ch] text-sm leading-[1.65] text-muted">
          Filter by category. Locked stay matte. Unlocked use one accent only.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter("All")}
            className={[
              "border px-3 py-2 data-label",
              filter === "All"
                ? "border-signal bg-signal text-crush"
                  : "border-line text-muted hover:text-ink",
              ].join(" ")}
            >
              ALL
            </button>
          {achievementCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={[
                "border px-3 py-2 data-label",
                filter === cat
                  ? "border-signal bg-signal/20 text-ink"
                  : "border-line text-muted hover:text-ink",
              ].join(" ")}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.id}
              className={[
                "border bg-panel px-4 py-4",
                item.unlocked
                  ? rarityBorderClass(item.rarity)
                  : "border-line opacity-50",
              ].join(" ")}
            >
              <p className="data-label text-muted">{item.category}</p>
              <p className="mt-2 font-display text-lg font-medium text-ink">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-[1.55] text-muted">{item.detail}</p>
              <p
                className={[
                  "mt-3 data-label",
                  item.unlocked
                    ? rarityTextClass(item.rarity)
                    : "text-muted",
                ].join(" ")}
              >
                {rarityLabel[item.rarity]}
                {item.unlocked ? "" : " · LOCKED"}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
