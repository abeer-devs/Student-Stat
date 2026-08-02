import type { Rarity } from "@/lib/game/rarity";

export type PlayerTitle = {
  id: string;
  label: string;
  rarity: Rarity;
  unlocked: boolean;
};

export const playerTitles: PlayerTitle[] = [
  { id: "explorer", label: "Explorer", rarity: "common", unlocked: true },
  { id: "cadet", label: "Cadet", rarity: "common", unlocked: true },
  { id: "navigator", label: "Navigator", rarity: "common", unlocked: true },
  { id: "pathfinder", label: "Pathfinder", rarity: "uncommon", unlocked: true },
  { id: "scholar", label: "Scholar", rarity: "uncommon", unlocked: true },
  { id: "strategist", label: "Strategist", rarity: "uncommon", unlocked: false },
  { id: "trailblazer", label: "Trailblazer", rarity: "rare", unlocked: true },
  {
    id: "constellation",
    label: "Constellation Master",
    rarity: "rare",
    unlocked: false,
  },
  {
    id: "chief-nav",
    label: "Chief Navigator",
    rarity: "rare",
    unlocked: false,
  },
  {
    id: "galaxy-guard",
    label: "Galaxy Guardian",
    rarity: "epic",
    unlocked: false,
  },
  {
    id: "quantum",
    label: "Quantum Explorer",
    rarity: "epic",
    unlocked: false,
  },
  {
    id: "cosmic",
    label: "Cosmic Commander",
    rarity: "epic",
    unlocked: false,
  },
  { id: "omega-elite", label: "Omega Elite", rarity: "legendary", unlocked: false },
  { id: "visionary", label: "The Visionary", rarity: "legendary", unlocked: false },
  { id: "architect", label: "The Architect", rarity: "legendary", unlocked: false },
  {
    id: "legend-omega",
    label: "Legend of Omega",
    rarity: "mythic",
    unlocked: false,
  },
  {
    id: "season-champ",
    label: "Season Champion",
    rarity: "mythic",
    unlocked: false,
  },
  {
    id: "math-master",
    label: "Mathematics Master",
    rarity: "omega",
    unlocked: false,
  },
  {
    id: "physics-pioneer",
    label: "Physics Pioneer",
    rarity: "omega",
    unlocked: false,
  },
  {
    id: "coding-legend",
    label: "Coding Legend",
    rarity: "omega",
    unlocked: false,
  },
  {
    id: "ai-innovator",
    label: "AI Innovator",
    rarity: "omega",
    unlocked: false,
  },
];

export const defaultTitleId = "trailblazer";
