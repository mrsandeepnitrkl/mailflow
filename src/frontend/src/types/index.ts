// Re-export all backend types for convenience
export type {
  User,
  Email,
  Label,
  Group,
  Domain,
  FilterRule,
  FilterCondition,
  FilterAction,
  LoginLog,
  PasswordResetRequest,
  Notification,
  AuditLog,
  SpamReport,
  AppSettings,
  AdminStats,
  PagedResult,
  PageRequest,
  UserId,
  EmailId,
  LabelId,
  GroupId,
  DomainId,
  NotifId,
  ResetReqId,
  AttachId,
  LogId,
  AuditId,
  FilterRuleId,
  SpamId,
  Timestamp,
} from "@/backend";
export {
  UserRole,
  UserStatus,
  FilterActionType,
  FilterField,
  FilterOperator,
  NotificationType,
  PasswordResetStatus,
} from "@/backend";

export type Theme = "light" | "dark" | "glassmorphism" | "material" | "minimal";

export interface FolderItem {
  id: string;
  label: string;
  icon: string;
  unreadCount?: number;
}

export interface ComposeData {
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  body: string;
  scheduledAt?: Date;
}
