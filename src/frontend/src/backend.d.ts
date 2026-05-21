import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface PagedResult {
    total: bigint;
    page: bigint;
    limit: bigint;
    items: Array<Email>;
}
export interface LoginLog {
    id: LogId;
    userId: UserId;
    loginAt: Timestamp;
    success: boolean;
    userAgent: string;
    ipAddress: string;
}
export interface AuditLog {
    id: AuditId;
    action: string;
    userId: UserId;
    timestamp: Timestamp;
    details: string;
    ipAddress: string;
}
export interface Group {
    id: GroupId;
    aliasEmail: string;
    name: string;
    createdAt: Timestamp;
    description: string;
    memberIds: Array<UserId>;
}
export type GroupId = string;
export type EmailId = string;
export interface FilterCondition {
    field: FilterField;
    value: string;
    operator: FilterOperator;
}
export type LabelId = string;
export type NotifId = string;
export interface Email {
    id: EmailId;
    attachmentIds: Array<AttachId>;
    fromEmail: string;
    subject: string;
    isStarred: boolean;
    isImportant: boolean;
    labels: Array<LabelId>;
    createdAt: Timestamp;
    isRead: boolean;
    sentAt?: Timestamp;
    toEmails: Array<string>;
    bccEmails: Array<string>;
    fromName: string;
    isMuted: boolean;
    bodyHtml: string;
    bodyText: string;
    threadId: string;
    ccEmails: Array<string>;
    folderId: string;
    scheduledAt?: Timestamp;
}
export interface SpamReport {
    id: SpamId;
    emailId: EmailId;
    createdAt: Timestamp;
    reportedBy: UserId;
    reason: string;
}
export interface Label {
    id: LabelId;
    userId: UserId;
    name: string;
    color: string;
}
export interface PageRequest {
    page: bigint;
    limit: bigint;
}
export type ResetReqId = string;
export type AttachId = string;
export interface User {
    id: UserId;
    status: UserStatus;
    vacationMessage: string;
    theme: string;
    signature: string;
    displayName: string;
    lastLoginAt: Timestamp;
    storageUsed: bigint;
    createdAt: Timestamp;
    role: UserRole;
    email: string;
    sessionToken: string;
    passwordHash: string;
    principalId: string;
    vacationEnabled: boolean;
    mustChangePassword: boolean;
    storageQuota: bigint;
}
export interface PublicUser {
    id: UserId;
    status: UserStatus;
    vacationMessage: string;
    theme: string;
    signature: string;
    displayName: string;
    lastLoginAt: Timestamp;
    storageUsed: bigint;
    createdAt: Timestamp;
    role: UserRole;
    email: string;
    principalId: string;
    vacationEnabled: boolean;
    mustChangePassword: boolean;
    storageQuota: bigint;
}
export interface FilterAction {
    value: string;
    actionType: FilterActionType;
}
export interface Domain {
    id: DomainId;
    mxRecord: string;
    domain: string;
    createdAt: Timestamp;
    spfRecord: string;
    isVerified: boolean;
    isDefault: boolean;
    dkimRecord: string;
    dmarcRecord: string;
}
export type LogId = string;
export type FilterRuleId = string;
export type AuditId = string;
export type UserId = string;
export interface FilterRule {
    id: FilterRuleId;
    userId: UserId;
    name: string;
    actions: Array<FilterAction>;
    isEnabled: boolean;
    conditions: Array<FilterCondition>;
}
export interface AppSettings {
    primaryColor: string;
    logoUrl: string;
    allowThemeChange: boolean;
    brandName: string;
    defaultTheme: string;
}
export type DomainId = string;
export interface UserSuggestion {
    displayName: string;
    userId: UserId;
    email: string;
}
export interface PasswordResetRequest {
    id: ResetReqId;
    status: PasswordResetStatus;
    userId: UserId;
    requestNote: string;
    requestedAt: Timestamp;
    resolvedAt?: Timestamp;
}
export interface Notification {
    id: NotifId;
    title: string;
    notifType: NotificationType;
    userId: UserId;
    createdAt: Timestamp;
    isRead: boolean;
    message: string;
}
export interface AdminStats {
    activeUsers: bigint;
    totalEmails: bigint;
    totalDomains: bigint;
    emailsSentToday: bigint;
    totalUsers: bigint;
    suspendedUsers: bigint;
    spamReports: bigint;
    lockedUsers: bigint;
    totalGroups: bigint;
}
export type SpamId = string;
export enum FilterActionType {
    MarkRead = "MarkRead",
    MoveToFolder = "MoveToFolder",
    StarEmail = "StarEmail",
    AddLabel = "AddLabel",
    DeleteEmail = "DeleteEmail"
}
export enum FilterField {
    To = "To",
    Body = "Body",
    From = "From",
    Subject = "Subject"
}
export enum FilterOperator {
    Contains = "Contains",
    StartsWith = "StartsWith",
    Equals = "Equals"
}
export enum NotificationType {
    AdminAlert = "AdminAlert",
    NewEmail = "NewEmail",
    SecurityAlert = "SecurityAlert"
}
export enum PasswordResetStatus {
    Approved = "Approved",
    Rejected = "Rejected",
    Pending = "Pending"
}
export enum UserRole {
    User = "User",
    Admin = "Admin"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum UserStatus {
    Active = "Active",
    Suspended = "Suspended",
    Locked = "Locked"
}
export interface backendInterface {
    adminChangeUserPassword(adminToken: string, userId: UserId, tempPassword: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminCreateUser(adminToken: string, email: string, displayName: string, tempPassword: string, role: UserRole): Promise<{
        __kind__: "ok";
        ok: PublicUser;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminUpdateOwnCredentials(adminToken: string, newEmail: string | null, currPassword: string, newPassword: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    changePassword(token: string, currentPassword: string, newPassword: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createDomain(adminToken: string, input: Domain): Promise<{
        __kind__: "ok";
        ok: Domain;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createFilterRule(input: FilterRule): Promise<{
        __kind__: "ok";
        ok: FilterRule;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createGroup(adminToken: string, input: Group): Promise<{
        __kind__: "ok";
        ok: Group;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createLabel(input: Label): Promise<{
        __kind__: "ok";
        ok: Label;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createSpamReport(input: SpamReport): Promise<{
        __kind__: "ok";
        ok: SpamReport;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteDomain(adminToken: string, domainId: DomainId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteEmail(emailId: EmailId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteFilterRule(ruleId: FilterRuleId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteGroup(adminToken: string, groupId: GroupId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteLabel(labelId: LabelId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteUser(adminToken: string, userId: UserId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getAdminStats(adminToken: string): Promise<AdminStats>;
    getAppSettings(): Promise<AppSettings>;
    getAuditLogs(userId: UserId): Promise<Array<AuditLog>>;
    getCallerUserRole(): Promise<UserRole__1>;
    getDomains(): Promise<Array<Domain>>;
    getEmailById(emailId: EmailId): Promise<Email | null>;
    getEmails(userId: UserId, folderId: string, page: PageRequest): Promise<PagedResult>;
    getFilterRules(userId: UserId): Promise<Array<FilterRule>>;
    getGroups(): Promise<Array<Group>>;
    getLabels(userId: UserId): Promise<Array<Label>>;
    getLoginLogs(userId: UserId): Promise<Array<LoginLog>>;
    getNotifications(userId: UserId): Promise<Array<Notification>>;
    getPasswordResetRequests(): Promise<Array<PasswordResetRequest>>;
    getUserById(userId: UserId): Promise<PublicUser | null>;
    getUsers(): Promise<Array<PublicUser>>;
    getUsersPublic(): Promise<Array<UserSuggestion>>;
    isCallerAdmin(): Promise<boolean>;
    isOpenAIConfigured(): Promise<boolean>;
    lockUser(adminToken: string, userId: UserId): Promise<{
        __kind__: "ok";
        ok: User;
    } | {
        __kind__: "err";
        err: string;
    }>;
    loginWithPassword(email: string, password: string): Promise<{
        __kind__: "ok";
        ok: {
            token: string;
            user: PublicUser;
        };
    } | {
        __kind__: "err";
        err: string;
    }>;
    logout(token: string): Promise<void>;
    markNotificationRead(notifId: NotifId): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    requestPasswordReset(email: string, reason: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    resolvePasswordResetRequest(adminToken: string, requestId: ResetReqId, newStatus: PasswordResetStatus): Promise<{
        __kind__: "ok";
        ok: PasswordResetRequest;
    } | {
        __kind__: "err";
        err: string;
    }>;
    searchUsers(queryText: string): Promise<Array<UserSuggestion>>;
    sendEmail(input: Email): Promise<{
        __kind__: "ok";
        ok: Email;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setAppSettings(adminToken: string, input: AppSettings): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setOpenAIApiKey(adminToken: string, key: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    suspendUser(adminToken: string, userId: UserId): Promise<{
        __kind__: "ok";
        ok: User;
    } | {
        __kind__: "err";
        err: string;
    }>;
    unlockUser(adminToken: string, userId: UserId): Promise<{
        __kind__: "ok";
        ok: User;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateDomain(adminToken: string, input: Domain): Promise<{
        __kind__: "ok";
        ok: Domain;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateEmail(input: Email): Promise<{
        __kind__: "ok";
        ok: Email;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateGroup(adminToken: string, input: Group): Promise<{
        __kind__: "ok";
        ok: Group;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateUser(adminToken: string, input: User): Promise<{
        __kind__: "ok";
        ok: User;
    } | {
        __kind__: "err";
        err: string;
    }>;
    validateSession(token: string): Promise<{
        __kind__: "ok";
        ok: PublicUser;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
