export type SubjectDifficulty = "EASY" | "MEDIUM" | "HARD";

export type SubjectTrack = {
  id: string;
  title: string;
  mentor: string;
  difficulty: SubjectDifficulty;
  xpReward: number;
  progress: number;
  lesson: string;
  href: string;
  accent: "signal" | "state" | "alert" | "synth";
};

/** Illustrative subject grid — not a live catalog. */
export const subjectTracks: SubjectTrack[] = [
  {
    id: "math",
    title: "Mathematics",
    mentor: "Prof. Newton AI",
    difficulty: "HARD",
    xpReward: 500,
    progress: 72,
    lesson: "Calculus: Derivatives",
    href: "/app/student/tutor",
    accent: "signal",
  },
  {
    id: "physics",
    title: "Physics",
    mentor: "Prof. Maxwell AI",
    difficulty: "HARD",
    xpReward: 480,
    progress: 45,
    lesson: "Mechanics: Forces",
    href: "/app/student/tutor",
    accent: "state",
  },
  {
    id: "chem",
    title: "Chemistry",
    mentor: "Prof. Curie AI",
    difficulty: "MEDIUM",
    xpReward: 420,
    progress: 38,
    lesson: "Bonds: Ionic pairs",
    href: "/app/student/tutor",
    accent: "signal",
  },
  {
    id: "bio",
    title: "Biology",
    mentor: "Prof. Darwin AI",
    difficulty: "MEDIUM",
    xpReward: 400,
    progress: 68,
    lesson: "Cells: Membrane",
    href: "/app/student/tutor",
    accent: "state",
  },
  {
    id: "cs",
    title: "Computer Science",
    mentor: "Prof. Turing AI",
    difficulty: "HARD",
    xpReward: 520,
    progress: 80,
    lesson: "Graphs: Traversal",
    href: "/app/student/tutor",
    accent: "synth",
  },
  {
    id: "english",
    title: "English",
    mentor: "Prof. Austen AI",
    difficulty: "EASY",
    xpReward: 320,
    progress: 55,
    lesson: "Rhetoric: Claims",
    href: "/app/student/tutor",
    accent: "alert",
  },
  {
    id: "history",
    title: "History",
    mentor: "Prof. Braudel AI",
    difficulty: "MEDIUM",
    xpReward: 360,
    progress: 25,
    lesson: "Empires: Trade routes",
    href: "/app/student/path",
    accent: "state",
  },
  {
    id: "geo",
    title: "Geography",
    mentor: "Prof. Humboldt AI",
    difficulty: "EASY",
    xpReward: 300,
    progress: 40,
    lesson: "Climate: Zones",
    href: "/app/student/path",
    accent: "signal",
  },
  {
    id: "civics",
    title: "Political Science",
    mentor: "Prof. Arendt AI",
    difficulty: "MEDIUM",
    xpReward: 340,
    progress: 20,
    lesson: "Systems: Checks",
    href: "/app/student/path",
    accent: "synth",
  },
  {
    id: "econ",
    title: "Economics",
    mentor: "Prof. Keynes AI",
    difficulty: "HARD",
    xpReward: 440,
    progress: 30,
    lesson: "Markets: Elasticity",
    href: "/app/student/tutor",
    accent: "state",
  },
  {
    id: "arts",
    title: "Fine Arts",
    mentor: "Prof. Kahlo AI",
    difficulty: "EASY",
    xpReward: 280,
    progress: 50,
    lesson: "Form: Composition",
    href: "/app/student/path",
    accent: "alert",
  },
];
