export type Season = {
  id: string;
  name: string;
  tagline: string;
  status: "active" | "upcoming";
  accent: "signal" | "state" | "synth" | "alert";
  rewards: string[];
};

export const seasons: Season[] = [
  {
    id: "s1",
    name: "Genesis",
    tagline: "Season 1 · Open the path. Prove the node.",
    status: "active",
    accent: "synth",
    rewards: ["Trailblazer title", "Genesis badge", "XP boost weekends", "Matte CRT theme"],
  },
  {
    id: "s2",
    name: "Orbit",
    tagline: "Season 2 · Transfer under new numbers.",
    status: "upcoming",
    accent: "signal",
    rewards: ["Navigator frame", "Orbit badge", "Guild crest"],
  },
  {
    id: "s3",
    name: "Eclipse",
    tagline: "Season 3 · Retention after rest days.",
    status: "upcoming",
    accent: "state",
    rewards: ["Scholar title", "Eclipse theme", "Accuracy board"],
  },
  {
    id: "s4",
    name: "Nova",
    tagline: "Season 4 · Cohort climb and mentor unlocks.",
    status: "upcoming",
    accent: "alert",
    rewards: ["Cosmic Commander", "Nova banner", "Season Champion"],
  },
];

export const activeSeason = seasons[0];
