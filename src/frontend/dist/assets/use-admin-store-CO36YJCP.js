import { d as useActor, V as useQuery, u as useAuth, W as useQueryClient, Y as useMutation, Z as QueryKeys, Q as unwrapResult, e as createActor } from "./index-BjqLlHHP.js";
function useUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.users(),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUsers();
    },
    enabled: !!actor && !isFetching
  });
}
function useAdminCreateUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      email,
      displayName,
      tempPassword,
      role
    }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.adminCreateUser(
          sessionToken,
          email,
          displayName,
          tempPassword,
          role
        )
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() })
  });
}
function useAdminChangeUserPassword() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      tempPassword
    }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.adminChangeUserPassword(sessionToken, userId, tempPassword)
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() })
  });
}
function useAdminUpdateCredentials() {
  const { actor } = useActor(createActor);
  const { sessionToken, refreshUser } = useAuth();
  return useMutation({
    mutationFn: async ({
      newEmail,
      currPassword,
      newPassword
    }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.adminUpdateOwnCredentials(
          sessionToken,
          newEmail,
          currPassword,
          newPassword
        )
      );
    },
    onSuccess: () => refreshUser()
  });
}
function useSuspendUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.suspendUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() })
  });
}
function useLockUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.lockUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() })
  });
}
function useUnlockUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.unlockUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() })
  });
}
function useDeleteUser() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.deleteUser(sessionToken, userId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.users() })
  });
}
function useGroups() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.groups(),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGroups();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateGroup() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (group) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.createGroup(sessionToken, group));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.groups() })
  });
}
function useUpdateGroup() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (group) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.updateGroup(sessionToken, group));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.groups() })
  });
}
function useDeleteGroup() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (groupId) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(await actor.deleteGroup(sessionToken, groupId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.groups() })
  });
}
function useAdminStats() {
  const { actor, isFetching } = useActor(createActor);
  const { sessionToken } = useAuth();
  return useQuery({
    queryKey: QueryKeys.adminStats(),
    queryFn: async () => {
      if (!actor || !sessionToken) return null;
      return actor.getAdminStats(sessionToken);
    },
    enabled: !!actor && !isFetching && !!sessionToken,
    refetchInterval: 6e4
  });
}
function useLoginLogs(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.loginLogs(userId),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLoginLogs(userId);
    },
    enabled: !!actor && !isFetching && !!userId
  });
}
function usePasswordResetRequests() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.passwordResets(),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPasswordResetRequests();
    },
    enabled: !!actor && !isFetching
  });
}
function useResolvePasswordReset() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      requestId,
      status
    }) => {
      if (!actor) throw new Error("Actor not ready");
      if (!sessionToken) throw new Error("Not authenticated");
      return unwrapResult(
        await actor.resolvePasswordResetRequest(
          sessionToken,
          requestId,
          status
        )
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.passwordResets() })
  });
}
export {
  useAdminStats as a,
  useUsers as b,
  useLockUser as c,
  useUnlockUser as d,
  useSuspendUser as e,
  useDeleteUser as f,
  useAdminCreateUser as g,
  useAdminChangeUserPassword as h,
  useGroups as i,
  useUpdateGroup as j,
  useCreateGroup as k,
  useDeleteGroup as l,
  useAdminUpdateCredentials as m,
  usePasswordResetRequests as n,
  useResolvePasswordReset as o,
  useLoginLogs as u
};
