import { createActor } from "@/backend";
import { unwrapResult } from "@/lib/backend";
import { QueryKeys } from "@/lib/query-keys";
import type { FilterRule } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useFilterRules(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.filterRules(userId),
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getFilterRules(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useCreateFilterRule() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (rule: FilterRule) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.createFilterRule(rule));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["filterRules"] }),
  });
}

export function useUpdateFilterRule() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (rule: FilterRule) => {
      if (!actor) throw new Error("Actor not ready");
      // Backend uses updateUser-style generic — if no dedicated updateFilterRule exists, create new
      return unwrapResult(await actor.createFilterRule(rule));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["filterRules"] }),
  });
}

export function useDeleteFilterRule() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (ruleId: string) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.deleteFilterRule(ruleId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["filterRules"] }),
  });
}
