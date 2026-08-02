import {
  achievements,
  campaignChapters,
  chapterLoot,
  dailyMission,
  heatWeek,
  QUEST_BASE_XP,
  QUEST_TARGET_XP,
  questNodes,
} from "@/lib/quest";

export type RiskLevel = "steady" | "watch" | "risk";

export type DemoStudent = {
  id: string;
  name: string;
  currentNode: string;
  mastery: number;
  streak: number;
  engagement: number;
  risk: RiskLevel;
  errorMix: { concept: number; careless: number; retention: number };
  confidence: number;
  unlockedThrough: number;
};

export type TopicGap = {
  id: string;
  label: string;
  strugglingPct: number;
  signal: string;
};

export const demoSelf = {
  level: 12,
  xp: QUEST_BASE_XP,
  targetXp: QUEST_TARGET_XP,
  streak: 14,
  unlockedThrough: 1,
  confidence: 62,
  style: "Analytical",
  strengths: ["Naming the whole before the part", "Fraction of a set"],
  weaknesses: ["Transfer to new numbers", "Retention after rest days"],
  recommended: "Run a short retrieval set on equivalent fractions.",
  wins: [
    "Cleared Parts with a clean hint ladder.",
    "Held a 14-day practice streak.",
    "Unlocked the Sets node on evidence, not speed.",
  ],
  focus: "Equivalent fractions before the next quiz.",
} as const;

export const demoStudents: DemoStudent[] = [
  {
    id: "s-amira",
    name: "Amira K.",
    currentNode: "Sets",
    mastery: 72,
    streak: 14,
    engagement: 86,
    risk: "steady",
    errorMix: { concept: 20, careless: 45, retention: 35 },
    confidence: 68,
    unlockedThrough: 1,
  },
  {
    id: "s-dev",
    name: "Dev M.",
    currentNode: "Parts",
    mastery: 41,
    streak: 3,
    engagement: 44,
    risk: "risk",
    errorMix: { concept: 60, careless: 15, retention: 25 },
    confidence: 38,
    unlockedThrough: 0,
  },
  {
    id: "s-jia",
    name: "Jia L.",
    currentNode: "Compare",
    mastery: 81,
    streak: 9,
    engagement: 78,
    risk: "steady",
    errorMix: { concept: 15, careless: 55, retention: 30 },
    confidence: 74,
    unlockedThrough: 2,
  },
  {
    id: "s-omar",
    name: "Omar R.",
    currentNode: "Sets",
    mastery: 58,
    streak: 6,
    engagement: 61,
    risk: "watch",
    errorMix: { concept: 35, careless: 25, retention: 40 },
    confidence: 52,
    unlockedThrough: 1,
  },
  {
    id: "s-priya",
    name: "Priya S.",
    currentNode: "Equivalent",
    mastery: 88,
    streak: 21,
    engagement: 92,
    risk: "steady",
    errorMix: { concept: 10, careless: 50, retention: 40 },
    confidence: 84,
    unlockedThrough: 3,
  },
  {
    id: "s-noah",
    name: "Noah T.",
    currentNode: "Parts",
    mastery: 36,
    streak: 1,
    engagement: 28,
    risk: "risk",
    errorMix: { concept: 55, careless: 20, retention: 25 },
    confidence: 31,
    unlockedThrough: 0,
  },
];

export const topicGaps: TopicGap[] = [
  {
    id: "trig-id",
    label: "Trigonometric identities",
    strugglingPct: 20,
    signal: "Suggest a short class review before the quiz.",
  },
  {
    id: "equiv-frac",
    label: "Equivalent fractions",
    strugglingPct: 34,
    signal: "Transfer prompts fail when numbers change.",
  },
  {
    id: "whole-set",
    label: "Whole of a set",
    strugglingPct: 18,
    signal: "Concept errors drop after one guided session.",
  },
  {
    id: "ratio-intro",
    label: "Intro ratios",
    strugglingPct: 41,
    signal: "Locked for most of the roster; wait on prerequisites.",
  },
];

export const parentChild = demoStudents[0];

export const conversationPrompts = [
  {
    id: "p1",
    topic: "Sets",
    prompt:
      "Ask Amira to explain what the whole group is before counting any shaded pieces.",
  },
  {
    id: "p2",
    topic: "Streak",
    prompt:
      "Celebrate the 14-day streak, then ask which day felt hardest and why.",
  },
  {
    id: "p3",
    topic: "Transfer",
    prompt:
      "Try one new fraction together with different numbers. No hurry, no score.",
  },
] as const;

export const masteryBars = questNodes.map((node, index) => ({
  id: node.id,
  label: node.label,
  mastery: Math.max(12, 92 - index * 18 - (index === 1 ? 0 : 6)),
  delta: index < 2 ? 8 - index * 2 : index === 2 ? 4 : 0,
}));

export {
  achievements,
  campaignChapters,
  chapterLoot,
  dailyMission,
  heatWeek,
  questNodes,
};
