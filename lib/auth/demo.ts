export type DemoRole = "student" | "teacher" | "parent";

export type DemoUser = {
  email: string;
  name: string;
  role: DemoRole;
};

export const DEMO_COOKIE = "student-stat-demo";
export const DEMO_USERS_KEY = "student-stat-demo-users";

export const roleHome: Record<DemoRole, string> = {
  student: "/app/student",
  teacher: "/app/teacher",
  parent: "/app/parent",
};

export function displayNameFromEmail(email: string) {
  const local = email.split("@")[0] ?? "learner";
  return local
    .replace(/[._-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .slice(0, 32);
}

function toBase64Url(json: string) {
  if (typeof btoa === "function") {
    return btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }
  return Buffer.from(json, "utf8").toString("base64url");
}

function fromBase64Url(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  if (typeof atob === "function") {
    return decodeURIComponent(escape(atob(padded)));
  }
  return Buffer.from(value, "base64url").toString("utf8");
}

export function encodeDemoUser(user: DemoUser) {
  return toBase64Url(JSON.stringify(user));
}

export function decodeDemoUser(value: string | undefined | null): DemoUser | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(fromBase64Url(value)) as DemoUser;
    if (
      !parsed?.email ||
      !parsed?.role ||
      !["student", "teacher", "parent"].includes(parsed.role)
    ) {
      return null;
    }
    return {
      email: parsed.email,
      name: parsed.name || displayNameFromEmail(parsed.email),
      role: parsed.role,
    };
  } catch {
    return null;
  }
}

export function readDemoCookieClient() {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${DEMO_COOKIE}=`));
  if (!match) return null;
  return decodeDemoUser(match.split("=").slice(1).join("="));
}

export function writeDemoCookieClient(user: DemoUser) {
  const value = encodeDemoUser(user);
  const maxAge = 60 * 60 * 24 * 30;
  document.cookie = `${DEMO_COOKIE}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function clearDemoCookieClient() {
  document.cookie = `${DEMO_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

export function loadDemoUsers(): Record<string, DemoUser> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(DEMO_USERS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, DemoUser>;
  } catch {
    return {};
  }
}

export function saveDemoUser(user: DemoUser) {
  const all = loadDemoUsers();
  all[user.email.toLowerCase()] = user;
  localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(all));
}

export function findDemoUser(email: string): DemoUser | null {
  const all = loadDemoUsers();
  return all[email.toLowerCase()] ?? null;
}
