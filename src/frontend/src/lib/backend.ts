import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
export { createActor };
export type { backendInterface } from "@/backend";
export * from "@/backend";

/**
 * Helper to unwrap Result types from backend calls.
 * Returns the ok value or throws with the err message.
 */
export function unwrapResult<T>(result: { __kind__: "ok"; ok: T } | { __kind__: "err"; err: string }): T {
  if (result.__kind__ === "err") {
    throw new Error(result.err);
  }
  return result.ok;
}

/**
 * Hook to get a typed actor instance.
 */
export function useBackendActor() {
  return useActor(createActor);
}

/**
 * Fetch all public users as suggestions for recipient autocomplete.
 */
export async function fetchUsersPublic(
  actor: ReturnType<typeof createActor>,
): Promise<Array<{ email: string; displayName: string; userId: string }>> {
  return actor.getUsersPublic();
}

/**
 * Search users by partial email or display name.
 */
export async function fetchSearchUsers(
  actor: ReturnType<typeof createActor>,
  queryText: string,
): Promise<Array<{ email: string; displayName: string; userId: string }>> {
  return actor.searchUsers(queryText);
}

