import type { Rarity } from "@/lib/game/rarity";

export type AchievementCategory =
  | "Academic"
  | "Projects"
  | "Coding"
  | "Attendance"
  | "Consistency"
  | "Creativity"
  | "Leadership"
  | "Sports"
  | "Music"
  | "Competitions";

export type CatalogAchievement = {
  id: string;
  label: string;
  detail: string;
  category: AchievementCategory;
  rarity: Rarity;
  unlocked: boolean;
};

export const achievementCategories: AchievementCategory[] = [
  "Academic",
  "Projects",
  "Coding",
  "Attendance",
  "Consistency",
  "Creativity",
  "Leadership",
  "Sports",
  "Music",
  "Competitions",
];

export const achievementsCatalog: CatalogAchievement[] = [
  {
    id: "first-read",
    label: "First read",
    detail: "Named the misunderstanding without a full re-teach.",
    category: "Academic",
    rarity: "common",
    unlocked: true,
  },
  {
    id: "lab-build",
    label: "Lab build",
    detail: "Finished a fractions lab with clean evidence.",
    category: "Projects",
    rarity: "uncommon",
    unlocked: true,
  },
  {
    id: "syntax-clear",
    label: "Syntax clear",
    detail: "Debugged a loop without skipping the reasoning step.",
    category: "Coding",
    rarity: "uncommon",
    unlocked: true,
  },
  {
    id: "on-time",
    label: "On time",
    detail: "Hit seven practice windows in a row.",
    category: "Attendance",
    rarity: "common",
    unlocked: true,
  },
  {
    id: "streak-hold",
    label: "Streak hold",
    detail: "Held a 14-day practice streak.",
    category: "Consistency",
    rarity: "rare",
    unlocked: true,
  },
  {
    id: "sketch-proof",
    label: "Sketch proof",
    detail: "Explained a concept with a drawn model.",
    category: "Creativity",
    rarity: "rare",
    unlocked: false,
  },
  {
    id: "peer-guide",
    label: "Peer guide",
    detail: "Helped a classmate name the whole before the part.",
    category: "Leadership",
    rarity: "epic",
    unlocked: false,
  },
  {
    id: "field-day",
    label: "Field day",
    detail: "Cleared a movement-based retrieval set.",
    category: "Sports",
    rarity: "common",
    unlocked: false,
  },
  {
    id: "tempo",
    label: "Tempo",
    detail: "Matched a rhythm drill to fraction timing.",
    category: "Music",
    rarity: "uncommon",
    unlocked: false,
  },
  {
    id: "quiz-edge",
    label: "Quiz edge",
    detail: "Top quartile accuracy on a cohort quiz.",
    category: "Competitions",
    rarity: "legendary",
    unlocked: false,
  },
];

export const BADGE_TOTAL = 120;
export const BADGE_COLLECTED = 46;
