export type NodeStatus = "mastered" | "active" | "locked";
export type AnswerChoice = "items" | "shaded" | "total";
export type QuestPhase = "idle" | "hinted" | "correct" | "wrong";

export type QuestNode = {
  id: string;
  label: string;
  x: number;
  y: number;
};

export type CampaignChapter = {
  id: string;
  title: string;
  body: string;
  signal: string;
  nodeId: string;
  tutor: string;
};

export type QuestState = {
  phase: QuestPhase;
  hintDepth: 0 | 1 | 2;
  xp: number;
  streak: number;
  confidence: number;
  unlockedThrough: number;
  selectedAnswer: AnswerChoice | null;
  statusMessage: string;
  combo: number;
  attempts: number;
};

export const QUEST_TARGET_XP = 2700;
export const QUEST_BASE_XP = 1580;
export const QUEST_CORRECT_XP = 240;
export const QUEST_HINT_COST = 40;

export const questNodes: QuestNode[] = [
  { id: "A1", label: "Parts", x: 48, y: 168 },
  { id: "A2", label: "Sets", x: 168, y: 108 },
  { id: "B1", label: "Compare", x: 300, y: 156 },
  { id: "B2", label: "Equivalent", x: 428, y: 84 },
  { id: "C1", label: "Ratios", x: 556, y: 140 },
];

export const campaignChapters: CampaignChapter[] = [
  {
    id: "diagnose",
    title: "Find the stuck point",
    body: "The tutor starts with what the student already said, then isolates the exact misunderstanding instead of restarting the whole lesson.",
    signal: "Error type: whole misidentified",
    nodeId: "A1",
    tutor: "What does the whole set represent? Name it in one sentence before we count anything.",
  },
  {
    id: "adapt",
    title: "Shrink the next hint",
    body: "Hints get smaller only when needed. Visual, stepwise, and story explanations stay tied to the same concept evidence.",
    signal: "Hint ladder ready",
    nodeId: "A2",
    tutor: "Point to every item first. That complete group is the whole. Now shade the part that matches the question.",
  },
  {
    id: "practice",
    title: "Practice at the right edge",
    body: "Once the whole is clear, the next prompts push transfer: same idea, different numbers, no answer spoilers.",
    signal: "Active concept: fractions of a set",
    nodeId: "B1",
    tutor: "If the set has 12 apples and 3 are green, what fraction of the set is green?",
  },
  {
    id: "earn",
    title: "Earn the unlock",
    body: "XP, streaks, and node unlocks only move when the student shows evidence. Rewards stay readable as learning state.",
    signal: "Mastery movement recorded",
    nodeId: "B2",
    tutor: "Nice. That answer unlocks the next prerequisite edge. Revision will return before the idea fades.",
  },
];

export const answerChoices: {
  id: AnswerChoice;
  label: string;
  correct: boolean;
}[] = [
  { id: "items", label: "Every item in the group", correct: true },
  { id: "shaded", label: "Only the shaded pieces", correct: false },
  { id: "total", label: "The number written first", correct: false },
];

export const initialQuestState: QuestState = {
  phase: "idle",
  hintDepth: 0,
  xp: QUEST_BASE_XP,
  streak: 14,
  confidence: 62,
  unlockedThrough: 1,
  selectedAnswer: null,
  statusMessage: "Illustrative session. Choose what the whole set means.",
  combo: 0,
  attempts: 0,
};

export function nodeStatus(
  index: number,
  unlockedThrough: number,
): NodeStatus {
  if (index < unlockedThrough) return "mastered";
  if (index === unlockedThrough) return "active";
  return "locked";
}

export function xpProgress(xp: number) {
  return Math.min(xp / QUEST_TARGET_XP, 1);
}

/** Crystals derived from XP — shared server/client helper. */
export function crystalsFromXp(xp: number) {
  return Math.floor(xp / 7);
}

export function reduceQuest(
  state: QuestState,
  action:
    | { type: "hint" }
    | { type: "answer"; choice: AnswerChoice }
    | { type: "reset" },
): QuestState {
  if (action.type === "reset") {
    return { ...initialQuestState };
  }

  if (action.type === "hint") {
    if (state.phase === "correct" || state.hintDepth >= 2) return state;
    const nextDepth = (state.hintDepth + 1) as 0 | 1 | 2;
    return {
      ...state,
      phase: "hinted",
      hintDepth: nextDepth,
      confidence: Math.min(state.confidence + 6, 92),
      statusMessage:
        nextDepth === 1
          ? "Smaller hint unlocked. Count the complete group first."
          : "Final hint unlocked. Shade only after the whole is named.",
    };
  }

  const selected = answerChoices.find((choice) => choice.id === action.choice);
  if (!selected) return state;

  if (selected.correct) {
    const nextCombo = state.combo + 1;
    const earned =
      QUEST_CORRECT_XP -
      state.hintDepth * QUEST_HINT_COST +
      Math.max(nextCombo - 1, 0) * 20;
    return {
      ...state,
      phase: "correct",
      selectedAnswer: action.choice,
      xp: state.xp + Math.max(earned, 80),
      streak: state.streak + 1,
      confidence: Math.min(state.confidence + 16, 96),
      unlockedThrough: Math.max(state.unlockedThrough, 2),
      combo: nextCombo,
      attempts: state.attempts + 1,
      statusMessage:
        nextCombo > 1
          ? `Correct. ${nextCombo}x combo. Illustrative XP recorded and Sets unlocked.`
          : "Correct. Illustrative XP recorded and Sets unlocked.",
    };
  }

  return {
    ...state,
    phase: "wrong",
    selectedAnswer: action.choice,
    confidence: Math.max(state.confidence - 8, 40),
    combo: 0,
    attempts: state.attempts + 1,
    statusMessage: "Not yet. The whole is the complete group, not the part.",
  };
}

export function chapterProgress(activeChapter: number) {
  return Math.min((activeChapter + 1) / campaignChapters.length, 1);
}

export type Achievement = {
  id: string;
  label: string;
  detail: string;
  unlocksAtChapter: number;
};

export const achievements: Achievement[] = [
  {
    id: "first-read",
    label: "First read",
    detail: "Named the misunderstanding without a full re-teach.",
    unlocksAtChapter: 0,
  },
  {
    id: "hint-discipline",
    label: "Hint discipline",
    detail: "Took the smallest hint that moved the reasoning.",
    unlocksAtChapter: 1,
  },
  {
    id: "transfer-proof",
    label: "Transfer proof",
    detail: "Applied the concept to numbers never practiced before.",
    unlocksAtChapter: 2,
  },
  {
    id: "node-cleared",
    label: "Node cleared",
    detail: "Evidence held across a full retrieval cycle.",
    unlocksAtChapter: 3,
  },
];

export const CHAPTER_XP = [120, 180, 260, 340];

export function campaignXp(activeChapter: number) {
  return CHAPTER_XP.slice(0, activeChapter + 1).reduce(
    (total, value) => total + value,
    0,
  );
}

export const CAMPAIGN_XP_TOTAL = CHAPTER_XP.reduce(
  (total, value) => total + value,
  0,
);

export type ChapterLoot = {
  id: string;
  label: string;
  rarity: "common" | "rare" | "epic";
};

export const chapterLoot: ChapterLoot[] = [
  { id: "scanner", label: "Error scanner", rarity: "common" },
  { id: "hint-chip", label: "Hint chip", rarity: "common" },
  { id: "transfer-key", label: "Transfer key", rarity: "rare" },
  { id: "mastery-seal", label: "Mastery seal", rarity: "epic" },
];

export const dailyMission = {
  title: "Name the whole before the part",
  reward: 180,
  progress: [true, true, false],
};

/** Illustrative 14-day activity cells: 0 idle, 1 practice, 2 mastery. */
export const heatWeek = [1, 2, 1, 0, 2, 1, 2, 1, 0, 1, 2, 2, 1, 2] as const;

/** Arcade heat ramp: void → electric cyan → hot magenta. */
export function heatCellClass(level: number): string {
  if (level >= 2) return "border-alert bg-alert";
  if (level === 1) return "border-synth-hi bg-synth-hi";
  return "border-line bg-void";
}

/** Next skill-node label after the current unlock frontier. */
export function nextUnlockLabel(unlockedThrough: number) {
  const next = questNodes[unlockedThrough + 1];
  return next?.label ?? "Path clear";
}

/** Badges earned when unlock index / chapter index reaches their gate. */
export function badgesEarnedAt(unlockIndex: number) {
  return achievements.filter((badge) => unlockIndex >= badge.unlocksAtChapter);
}

/** Equipped loot chip for the current chapter/unlock frontier. */
export function equippedLoot(unlockIndex: number) {
  if (unlockIndex < 0) return null;
  const index = Math.min(unlockIndex, chapterLoot.length - 1);
  return chapterLoot[index] ?? null;
}
