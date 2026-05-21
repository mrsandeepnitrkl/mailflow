import { createActor } from "@/backend";
import { unwrapResult } from "@/lib/backend";
import { QueryKeys } from "@/lib/query-keys";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext";

export interface AISettings {
  openAIKeyConfigured: boolean;
  aiEnabled: boolean;
  userAISuggestions: boolean;
}

export function useIsOpenAIConfigured() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.aiSettings(),
    queryFn: async () => {
      if (!actor) return false;
      return actor.isOpenAIConfigured();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useSetOpenAIApiKey() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (key: string) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.setOpenAIApiKey(sessionToken ?? "", key));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.aiSettings() }),
  });
}

export function useUpdateUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (
      user: Parameters<NonNullable<typeof actor>["updateUser"]>[1],
    ) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.updateUser(sessionToken ?? "", user));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });
}
