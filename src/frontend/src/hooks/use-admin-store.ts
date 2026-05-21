import { createActor } from "@/backend";
import { useAuth } from "@/contexts/AuthContext";
import { unwrapResult } from "@/lib/backend";
import { QueryKeys } from "@/lib/query-keys";
import type { Domain, Group, User, UserRole } from "@/types";
import type { PasswordResetStatus } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// ─── User queries ──────────────────────────────────────────────────────────────

export function useUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.users(),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUser(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.user(userId),
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getUserById(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useAdminCreateUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      email,
      displayName,
      tempPassword,
      role,
    }: {
      email: string;
      displayName: string;
      tempPassword: string;
      role: UserRole;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.adminCreateUser(
          sessionToken,
          email,
          displayName,
          tempPassword,
          role,
        ),
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() }),
  });
}

export function useAdminChangeUserPassword() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      tempPassword,
    }: { userId: string; tempPassword: string }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.adminChangeUserPassword(sessionToken, userId, tempPassword),
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() }),
  });
}

export function useAdminUpdateCredentials() {
  const { actor } = useActor(createActor);
  const { sessionToken, refreshUser } = useAuth();
  return useMutation({
    mutationFn: async ({
      newEmail,
      currPassword,
      newPassword,
    }: {
      newEmail: string | null;
      currPassword: string;
      newPassword: string | null;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.adminUpdateOwnCredentials(
          sessionToken,
          newEmail,
          currPassword,
          newPassword,
        ),
      );
    },
    onSuccess: () => refreshUser(),
  });
}

export function useUpdateUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (user: User) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.updateUser(sessionToken, user));
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: QueryKeys.user(variables.id) });
      qc.invalidateQueries({ queryKey: QueryKeys.users() });
    },
  });
}

export function useSuspendUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.suspendUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() }),
  });
}

export function useLockUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.lockUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() }),
  });
}

export function useUnlockUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.unlockUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() }),
  });
}

export function useDeleteUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.deleteUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() }),
  });
}

// ─── Group queries ─────────────────────────────────────────────────────────────

export function useGroups() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.groups(),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGroups();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateGroup() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (group: Group) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.createGroup(sessionToken, group));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.groups() }),
  });
}

export function useUpdateGroup() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (group: Group) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.updateGroup(sessionToken, group));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.groups() }),
  });
}

export function useDeleteGroup() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (groupId: string) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.deleteGroup(sessionToken, groupId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.groups() }),
  });
}

// ─── Domain queries ───────────────────────────────────────────────────────────

export function useDomains() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.domains(),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDomains();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateDomain() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (domain: Domain) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.createDomain(sessionToken, domain));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.domains() }),
  });
}

export function useUpdateDomain() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (domain: Domain) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.updateDomain(sessionToken, domain));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.domains() }),
  });
}

export function useDeleteDomain() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (domainId: string) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.deleteDomain(sessionToken, domainId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.domains() }),
  });
}

// ─── Stats / Logs ──────────────────────────────────────────────────────────────

export function useAdminStats() {
  const { actor, isFetching } = useActor(createActor);
  const { sessionToken } = useAuth();
  return useQuery({
    queryKey: QueryKeys.adminStats(),
    queryFn: async () => {
      if (!actor || !sessionToken) return null;
      return actor.getAdminStats(sessionToken);
    },
    enabled: !!actor && !isFetching && !!sessionToken,
    refetchInterval: 60_000,
  });
}

export function useAuditLogs(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.auditLogs(userId),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAuditLogs(userId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLoginLogs(userId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.loginLogs(userId),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLoginLogs(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

// ─── Password Reset ─────────────────────────────────────────────────────────

export function usePasswordResetRequests() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.passwordResets(),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPasswordResetRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useResolvePasswordReset() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      requestId,
      status,
    }: {
      requestId: string;
      status: PasswordResetStatus;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.resolvePasswordResetRequest(
          sessionToken,
          requestId,
          status,
        ),
      );
    },
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: QueryKeys.passwordResets() }),
  });
}
