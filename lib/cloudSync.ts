import type { SupabaseClient } from "@supabase/supabase-js";
import type { TrackerState } from "./types";

export const STATE_TABLE = "user_state";

/** Wait this long before the 1st, 2nd, 3rd... retry of a failed save (the last delay repeats). */
export const RETRY_DELAYS_MS = [4_000, 15_000, 60_000, 180_000];

/**
 * Saves the state to the user's cloud row. Supabase reports failures (expired session, offline,
 * a rejected write) in the returned `{ error }` instead of throwing, so the result has to be
 * checked — otherwise the app believes a save worked when it didn't.
 */
export async function pushStateToCloud(supabase: SupabaseClient, userId: string, state: TrackerState): Promise<boolean> {
  try {
    const { error } = await supabase.from(STATE_TABLE).upsert({ user_id: userId, state });
    if (error) {
      console.warn("[sync] couldn't save to your account:", error.message);
      return false;
    }
    return true;
  } catch (e) {
    console.warn("[sync] couldn't save to your account:", e);
    return false;
  }
}
