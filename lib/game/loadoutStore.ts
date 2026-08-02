"use client";

import { useCallback, useEffect, useState } from "react";
import { defaultTitleId } from "@/lib/demo/titles";
import type { GuildId } from "@/lib/demo/leaderboards";

const KEY = "student-stat-loadout";

export type LoadoutState = {
  titleId: string;
  guild: GuildId;
  badgeId: string;
  bannerId: string;
  themeId: string;
  frameId: string;
};

const defaults: LoadoutState = {
  titleId: defaultTitleId,
  guild: "Phoenix",
  badgeId: "streak-hold",
  bannerId: "genesis",
  themeId: "crt",
  frameId: "phoenix",
};

function read(): LoadoutState {
  if (typeof window === "undefined") return defaults;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

function write(next: LoadoutState) {
  localStorage.setItem(KEY, JSON.stringify(next));
}

export function useLoadout() {
  const [loadout, setLoadout] = useState<LoadoutState>(defaults);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLoadout(read());
    setReady(true);
  }, []);

  const equipTitle = useCallback((titleId: string) => {
    setLoadout((prev) => {
      const next = { ...prev, titleId };
      write(next);
      return next;
    });
  }, []);

  const setGuild = useCallback((guild: GuildId) => {
    setLoadout((prev) => {
      const next = { ...prev, guild };
      write(next);
      return next;
    });
  }, []);

  return { loadout, ready, equipTitle, setGuild };
}
