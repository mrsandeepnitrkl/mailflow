import { createActor } from "@/backend";
import { unwrapResult } from "@/lib/backend";
import { QueryKeys } from "@/lib/query-keys";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useNotifications(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.notifications(userId),
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getNotifications(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
    refetchInterval: 10_000,
    staleTime: 9_000,
  });
}

export function useUnreadNotificationCount(userId: string) {
  const { data } = useNotifications(userId);
  return data?.filter((n) => !n.isRead).length ?? 0;
}

export function useMarkNotificationRead() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (notifId: string) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.markNotificationRead(notifId));
    },
    onSuccess: (_data, _vars, _ctx) => {
      qc.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
