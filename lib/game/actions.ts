"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { QUEST_CORRECT_XP, QUEST_HINT_COST } from "@/lib/quest";

function supabaseReady() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export async function getSessionProfile() {
  if (!supabaseReady()) return { user: null, profile: null };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, display_name, role")
    .eq("id", user.id)
    .maybeSingle();

  return { user, profile };
}

export async function getStudentProgress(userId?: string) {
  if (!supabaseReady()) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const id = userId ?? user.id;
  const { data } = await supabase
    .from("student_progress")
    .select("*")
    .eq("user_id", id)
    .maybeSingle();

  return data;
}

export async function getMissionProgress() {
  if (!supabaseReady()) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("mission_progress")
    .select("*, missions(title, reward_xp, step_count)")
    .eq("user_id", user.id)
    .eq("mission_id", "daily-whole")
    .maybeSingle();

  return data;
}

export async function getUserBadges(userId?: string) {
  if (!supabaseReady()) return [];
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const id = userId ?? user.id;
  const { data } = await supabase
    .from("user_badges")
    .select("badge_id, earned_at, badges(label, detail, unlocks_at)")
    .eq("user_id", id);

  return data ?? [];
}

export async function getLinkedChildProgress() {
  if (!supabaseReady()) return null;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: link } = await supabase
    .from("parent_links")
    .select("student_id")
    .eq("parent_id", user.id)
    .limit(1)
    .maybeSingle();

  if (!link?.student_id) return null;

  const [{ data: profile }, { data: progress }, badges] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, display_name, email")
      .eq("id", link.student_id)
      .maybeSingle(),
    supabase
      .from("student_progress")
      .select("*")
      .eq("user_id", link.student_id)
      .maybeSingle(),
    getUserBadges(link.student_id),
  ]);

  return { profile, progress, badges };
}

export async function awardTutorClear(hintDepth: number) {
  if (!supabaseReady()) {
    return { ok: false as const, error: "Supabase not configured" };
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Not signed in" };

  const { data: row } = await supabase
    .from("student_progress")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!row) return { ok: false as const, error: "No progress row" };

  const nextCombo = (row.combo ?? 0) + 1;
  const earned = Math.max(
    QUEST_CORRECT_XP -
      hintDepth * QUEST_HINT_COST +
      Math.max(nextCombo - 1, 0) * 20,
    80,
  );
  const unlocked = Math.max(row.unlocked_through, 2);
  const xp = row.xp + earned;
  const level = Math.max(row.level, 12 + Math.floor((xp - 1580) / 400));

  const { error } = await supabase
    .from("student_progress")
    .update({
      xp,
      level,
      streak_days: row.streak_days + 1,
      unlocked_through: unlocked,
      confidence: Math.min(row.confidence + 16, 96),
      combo: nextCombo,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id);

  if (error) return { ok: false as const, error: error.message };

  const badgeGates: Record<string, number> = {
    "first-read": 0,
    "hint-discipline": 1,
    "transfer-proof": 2,
    "node-cleared": 3,
  };
  for (const [badgeId, unlockAt] of Object.entries(badgeGates)) {
    if (unlocked >= unlockAt) {
      await supabase.from("user_badges").upsert(
        { user_id: user.id, badge_id: badgeId },
        { onConflict: "user_id,badge_id" },
      );
    }
  }

  const { data: mission } = await supabase
    .from("mission_progress")
    .select("steps_done, completed")
    .eq("user_id", user.id)
    .eq("mission_id", "daily-whole")
    .maybeSingle();

  if (mission && !mission.completed) {
    const steps = Math.min((mission.steps_done ?? 0) + 1, 3);
    await supabase
      .from("mission_progress")
      .update({
        steps_done: steps,
        updated_at: new Date().toISOString(),
      })
      .eq("user_id", user.id)
      .eq("mission_id", "daily-whole");
  }

  revalidatePath("/app/student");
  revalidatePath("/app/student/quests");
  revalidatePath("/app/student/tutor");

  return { ok: true as const, earned, xp, unlocked, combo: nextCombo };
}

export async function claimDailyMission() {
  if (!supabaseReady()) {
    return { ok: false as const, error: "Supabase not configured" };
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false as const, error: "Not signed in" };

  const { data: mission } = await supabase
    .from("mission_progress")
    .select("completed, steps_done, missions(reward_xp)")
    .eq("user_id", user.id)
    .eq("mission_id", "daily-whole")
    .maybeSingle();

  if (!mission) return { ok: false as const, error: "No mission" };
  if (mission.completed) return { ok: false as const, error: "Already claimed" };
  if ((mission.steps_done ?? 0) < 3) {
    return { ok: false as const, error: "Complete all steps first" };
  }

  const reward =
    (mission.missions as { reward_xp?: number } | null)?.reward_xp ?? 180;

  const { data: row } = await supabase
    .from("student_progress")
    .select("xp")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!row) return { ok: false as const, error: "No progress" };

  await supabase
    .from("mission_progress")
    .update({ completed: true, updated_at: new Date().toISOString() })
    .eq("user_id", user.id)
    .eq("mission_id", "daily-whole");

  await supabase
    .from("student_progress")
    .update({
      xp: row.xp + reward,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id);

  revalidatePath("/app/student");
  revalidatePath("/app/student/quests");
  return { ok: true as const, reward };
}

export async function signOutAction() {
  if (!supabaseReady()) return;
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
}
