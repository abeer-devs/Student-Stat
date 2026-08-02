export type MiniGame = {
  id: string;
  title: string;
  blurb: string;
  xpReward: number;
  href: string;
};

export const miniGames: MiniGame[] = [
  {
    id: "algebra",
    title: "Algebra Arena",
    blurb: "Solve under a soft timer. Hints cost combo.",
    xpReward: 200,
    href: "/app/student/tutor",
  },
  {
    id: "physics",
    title: "Physics Escape",
    blurb: "Force diagrams as escape routes.",
    xpReward: 220,
    href: "/app/student/tutor",
  },
  {
    id: "chem",
    title: "Chemistry Lab",
    blurb: "Balance reactions with Socratic checks.",
    xpReward: 210,
    href: "/app/student/tutor",
  },
  {
    id: "dna",
    title: "DNA Detective",
    blurb: "Trace base pairs before the reveal.",
    xpReward: 230,
    href: "/app/student/path",
  },
  {
    id: "code",
    title: "Code Quest",
    blurb: "Debug loops without skipping the why.",
    xpReward: 250,
    href: "/app/student/tutor",
  },
  {
    id: "history",
    title: "History Wars",
    blurb: "Cause chains as campaign maps.",
    xpReward: 180,
    href: "/app/student/path",
  },
  {
    id: "galaxy-quiz",
    title: "Galaxy Quiz",
    blurb: "Mixed-subject retrieval sprint.",
    xpReward: 300,
    href: "/app/student/tutor",
  },
  {
    id: "exam-rush",
    title: "Exam Rush",
    blurb: "Short sets that mirror quiz pressure.",
    xpReward: 280,
    href: "/app/student/tutor",
  },
  {
    id: "formula",
    title: "Formula Frenzy",
    blurb: "Name the formula before plugging numbers.",
    xpReward: 240,
    href: "/app/student/tutor",
  },
  {
    id: "logic",
    title: "Logic Labyrinth",
    blurb: "Premise, step, conclusion — no shortcuts.",
    xpReward: 260,
    href: "/app/student/path",
  },
];
