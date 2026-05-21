import { createActor } from "@/backend";
import { unwrapResult } from "@/lib/backend";
import { QueryKeys } from "@/lib/query-keys";
import type { Email, PageRequest } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const DEFAULT_PAGE: PageRequest = { page: BigInt(0), limit: BigInt(50) };

export function useEmails(userId: string, folder: string, page = DEFAULT_PAGE) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.emails(userId, folder, Number(page.page)),
    queryFn: async () => {
      if (!actor)
        return {
          total: BigInt(0),
          page: BigInt(0),
          limit: BigInt(50),
          items: [],
        };
      return actor.getEmails(userId, folder, page);
    },
    enabled: !!actor && !isFetching && !!userId,
    staleTime: 30_000,
  });
}

export function useEmail(emailId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.email(emailId),
    queryFn: async () => {
      if (!actor || !emailId) return null;
      return actor.getEmailById(emailId);
    },
    enabled: !!actor && !isFetching && !!emailId,
  });
}

export function useLabels(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.labels(userId),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLabels(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useSendEmail() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (email: Email) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.sendEmail(email));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["emails"] });
    },
  });
}

export function useUpdateEmail() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (email: Email) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.updateEmail(email));
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: QueryKeys.email(variables.id) });
      qc.invalidateQueries({ queryKey: ["emails"] });
    },
  });
}

export function useDeleteEmail() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (emailId: string) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.deleteEmail(emailId));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["emails"] });
    },
  });
}

export function useUnreadCount(userId: string, folder = "inbox") {
  const { data } = useEmails(userId, folder);
  const unread = data?.items.filter((e) => !e.isRead).length ?? 0;
  return unread;
}
