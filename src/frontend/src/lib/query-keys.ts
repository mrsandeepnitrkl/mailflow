export const QueryKeys = {
  emails: (userId: string, folder: string, page?: number) =>
    ["emails", userId, folder, page] as const,
  email: (emailId: string) => ["email", emailId] as const,
  labels: (userId: string) => ["labels", userId] as const,
  notifications: (userId: string) => ["notifications", userId] as const,
  unreadCount: (userId: string) => ["unreadCount", userId] as const,
  users: () => ["users"] as const,
  user: (userId: string) => ["user", userId] as const,
  groups: () => ["groups"] as const,
  domains: () => ["domains"] as const,
  adminStats: () => ["adminStats"] as const,
  auditLogs: (userId: string) => ["auditLogs", userId] as const,
  loginLogs: (userId: string) => ["loginLogs", userId] as const,
  passwordResets: () => ["passwordResets"] as const,
  filterRules: (userId: string) => ["filterRules", userId] as const,
  aiSettings: () => ["aiSettings"] as const,
  appSettings: () => ["appSettings"] as const,
} as const;
