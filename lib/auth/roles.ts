export type AppRole = "student" | "teacher" | "parent";

export const roleHome: Record<AppRole, string> = {
  student: "/app/student",
  teacher: "/app/teacher",
  parent: "/app/parent",
};

export function isAppRole(value: string | null | undefined): value is AppRole {
  return value === "student" || value === "teacher" || value === "parent";
}

export function displayNameFromEmail(email: string) {
  const local = email.split("@")[0] ?? "learner";
  return local
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .slice(0, 32);
}

export type StudentProgressRow = {
  user_id: string;
  xp: number;
  level: number;
  streak_days: number;
  unlocked_through: number;
  confidence: number;
  combo: number;
};

export type ProfileRow = {
  id: string;
  email: string;
  display_name: string;
  role: AppRole;
};
