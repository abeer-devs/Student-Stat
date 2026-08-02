export type GuildId = "Phoenix" | "Aurora" | "Nebula" | "Comet";

export type BoardId =
  | "global"
  | "school"
  | "friends"
  | "weekly"
  | "streak"
  | "accuracy";

export type LeaderboardEntry = {
  rank: number;
  name: string;
  title: string;
  guild: GuildId;
  xp: number;
  level: number;
  streak?: number;
  accuracy?: number;
  isYou?: boolean;
};

export type LeaderboardBoard = {
  id: BoardId;
  label: string;
  entries: LeaderboardEntry[];
};

export const boards: LeaderboardBoard[] = [
  {
    id: "global",
    label: "Global Explorer Rankings",
    entries: [
      {
        rank: 1,
        name: "Nova_Reyes",
        title: "Cosmic Commander",
        guild: "Phoenix",
        xp: 124800,
        level: 42,
      },
      {
        rank: 2,
        name: "Kai_Orbital",
        title: "Quantum Explorer",
        guild: "Aurora",
        xp: 118200,
        level: 39,
      },
      {
        rank: 3,
        name: "Zara_Quark",
        title: "Galaxy Guardian",
        guild: "Phoenix",
        xp: 110400,
        level: 37,
      },
      {
        rank: 23,
        name: "You",
        title: "Trailblazer",
        guild: "Phoenix",
        xp: 84520,
        level: 14,
        isYou: true,
      },
    ],
  },
  {
    id: "school",
    label: "School Rankings",
    entries: [
      {
        rank: 1,
        name: "Priya_S",
        title: "Scholar",
        guild: "Nebula",
        xp: 92100,
        level: 18,
      },
      {
        rank: 2,
        name: "Amira_K",
        title: "Pathfinder",
        guild: "Phoenix",
        xp: 88400,
        level: 16,
      },
      {
        rank: 4,
        name: "You",
        title: "Trailblazer",
        guild: "Phoenix",
        xp: 84520,
        level: 14,
        isYou: true,
      },
    ],
  },
  {
    id: "friends",
    label: "Friends Rankings",
    entries: [
      {
        rank: 1,
        name: "Jia_L",
        title: "Navigator",
        guild: "Aurora",
        xp: 90200,
        level: 15,
      },
      {
        rank: 2,
        name: "You",
        title: "Trailblazer",
        guild: "Phoenix",
        xp: 84520,
        level: 14,
        isYou: true,
      },
      {
        rank: 3,
        name: "Omar_R",
        title: "Cadet",
        guild: "Comet",
        xp: 61200,
        level: 11,
      },
    ],
  },
  {
    id: "weekly",
    label: "Weekly XP Rankings",
    entries: [
      {
        rank: 1,
        name: "Dev_M",
        title: "Explorer",
        guild: "Comet",
        xp: 4200,
        level: 10,
      },
      {
        rank: 2,
        name: "You",
        title: "Trailblazer",
        guild: "Phoenix",
        xp: 3180,
        level: 14,
        isYou: true,
      },
      {
        rank: 3,
        name: "Noah_T",
        title: "Cadet",
        guild: "Nebula",
        xp: 2100,
        level: 9,
      },
    ],
  },
  {
    id: "streak",
    label: "Longest Streak",
    entries: [
      {
        rank: 1,
        name: "Priya_S",
        title: "Scholar",
        guild: "Nebula",
        xp: 92100,
        level: 18,
        streak: 21,
      },
      {
        rank: 2,
        name: "You",
        title: "Trailblazer",
        guild: "Phoenix",
        xp: 84520,
        level: 14,
        streak: 14,
        isYou: true,
      },
      {
        rank: 3,
        name: "Amira_K",
        title: "Pathfinder",
        guild: "Phoenix",
        xp: 88400,
        level: 16,
        streak: 14,
      },
    ],
  },
  {
    id: "accuracy",
    label: "Quiz Accuracy Rankings",
    entries: [
      {
        rank: 1,
        name: "Jia_L",
        title: "Navigator",
        guild: "Aurora",
        xp: 90200,
        level: 15,
        accuracy: 94,
      },
      {
        rank: 2,
        name: "You",
        title: "Trailblazer",
        guild: "Phoenix",
        xp: 84520,
        level: 14,
        accuracy: 88,
        isYou: true,
      },
      {
        rank: 3,
        name: "Zara_Quark",
        title: "Galaxy Guardian",
        guild: "Phoenix",
        xp: 110400,
        level: 37,
        accuracy: 86,
      },
    ],
  },
];
