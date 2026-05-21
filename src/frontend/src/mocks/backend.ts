import type { backendInterface } from "../backend";
import {
  FilterActionType,
  FilterField,
  FilterOperator,
  NotificationType,
  PasswordResetStatus,
  UserRole,
  UserRole__1,
  UserStatus,
} from "../backend";
import type { PublicUser, User } from "../backend";

const NOW = BigInt(Date.now()) * BigInt(1_000_000);
const YESTERDAY = NOW - BigInt(86_400_000_000_000);

const MOCK_TOKEN = "mock-session-token";

const adminUser: PublicUser = {
  id: "admin-1",
  status: UserStatus.Active,
  vacationMessage: "",
  theme: "light",
  signature: "",
  displayName: "Sandeep",
  lastLoginAt: NOW,
  storageUsed: BigInt(0),
  createdAt: YESTERDAY,
  role: UserRole.Admin,
  email: "sandeep@webmail.in",
  principalId: "aaaaa-aaaaa",
  vacationEnabled: false,
  mustChangePassword: false,
  storageQuota: BigInt(50_000_000_000),
};

const sampleUser: PublicUser = {
  id: "user-1",
  status: UserStatus.Active,
  vacationMessage: "",
  theme: "light",
  signature: "Best,\nJohn Doe",
  displayName: "John Doe",
  lastLoginAt: YESTERDAY,
  storageUsed: BigInt(250_000_000),
  createdAt: YESTERDAY,
  role: UserRole.User,
  email: "john.doe@mailflow.com",
  principalId: "bbbbb-bbbbb",
  vacationEnabled: false,
  mustChangePassword: false,
  storageQuota: BigInt(5_000_000_000),
};

const sampleUser2: PublicUser = {
  id: "user-2",
  status: UserStatus.Active,
  vacationMessage: "",
  theme: "dark",
  signature: "",
  displayName: "Jane Smith",
  lastLoginAt: NOW,
  storageUsed: BigInt(1_200_000_000),
  createdAt: YESTERDAY,
  role: UserRole.User,
  email: "jane.smith@mailflow.com",
  principalId: "ccccc-ccccc",
  vacationEnabled: false,
  mustChangePassword: false,
  storageQuota: BigInt(5_000_000_000),
};

const sampleUser3: PublicUser = {
  id: "user-3",
  status: UserStatus.Locked,
  vacationMessage: "",
  theme: "light",
  signature: "",
  displayName: "Bob Johnson",
  lastLoginAt: YESTERDAY,
  storageUsed: BigInt(800_000_000),
  createdAt: YESTERDAY,
  role: UserRole.User,
  email: "bob.johnson@mailflow.com",
  principalId: "ddddd-ddddd",
  vacationEnabled: false,
  mustChangePassword: true,
  storageQuota: BigInt(5_000_000_000),
};

// In-memory store for mock state
let mockUsers: PublicUser[] = [adminUser, sampleUser, sampleUser2, sampleUser3];
let mockCredentials: Record<string, string> = {
  "sandeep@webmail.in": "sandeep@123",
  "john.doe@mailflow.com": "password123",
  "jane.smith@mailflow.com": "password123",
  "bob.johnson@mailflow.com": "password123",
};
let mockAdminEmail = "sandeep@webmail.in";
let mockPasswordResets = [
  {
    id: "reset-1",
    status: PasswordResetStatus.Pending,
    userId: "user-3",
    requestNote: "I forgot my password and need access restored.",
    requestedAt: YESTERDAY,
    resolvedAt: undefined as bigint | undefined,
  },
  {
    id: "reset-2",
    status: PasswordResetStatus.Pending,
    userId: "user-1",
    requestNote: "Please reset my password, I have been locked out.",
    requestedAt: NOW - BigInt(7_200_000_000_000),
    resolvedAt: undefined as bigint | undefined,
  },
];

const sampleEmail1 = {
  id: "email-1",
  attachmentIds: [] as string[],
  fromEmail: "newsletter@techdigest.io",
  subject: "Your Weekly Tech Digest — AI Tools, Releases & Must-Reads",
  isStarred: false,
  isImportant: false,
  labels: [] as string[],
  createdAt: NOW - BigInt(3_600_000_000_000),
  isRead: false,
  toEmails: ["john.doe@mailflow.com"],
  bccEmails: [] as string[],
  fromName: "Tech Digest",
  isMuted: false,
  bodyHtml: "<p>Hello John,</p><p>Here's your weekly roundup of the top tech stories...</p>",
  bodyText: "Hello John,\nHere's your weekly roundup of the top tech stories...",
  threadId: "thread-1",
  ccEmails: [] as string[],
  folderId: "inbox",
  scheduledAt: undefined as bigint | undefined,
  sentAt: undefined as bigint | undefined,
};

const sampleEmail2 = {
  id: "email-2",
  attachmentIds: ["att-1"],
  fromEmail: "sarah.chen@acmecorp.com",
  subject: "Re: Q4 Budget Review — Action Items",
  isStarred: true,
  isImportant: true,
  labels: ["label-work"],
  createdAt: NOW - BigInt(7_200_000_000_000),
  isRead: true,
  toEmails: ["john.doe@mailflow.com"],
  bccEmails: [] as string[],
  fromName: "Sarah Chen",
  isMuted: false,
  bodyHtml: "<p>Hi John,</p><p>Please find the updated budget spreadsheet attached.</p>",
  bodyText: "Hi John,\nPlease find the updated budget spreadsheet attached.",
  threadId: "thread-2",
  ccEmails: ["mike.torres@acmecorp.com"],
  folderId: "inbox",
  scheduledAt: undefined as bigint | undefined,
  sentAt: NOW - BigInt(7_200_000_000_000),
};

const sampleEmail3 = {
  id: "email-3",
  attachmentIds: [] as string[],
  fromEmail: "noreply@github.com",
  subject: "[GitHub] A new sign-in to your account from Chrome on macOS",
  isStarred: false,
  isImportant: false,
  labels: [] as string[],
  createdAt: NOW - BigInt(14_400_000_000_000),
  isRead: true,
  toEmails: ["john.doe@mailflow.com"],
  bccEmails: [] as string[],
  fromName: "GitHub",
  isMuted: false,
  bodyHtml: "<p>We noticed a new sign-in to your GitHub account.</p>",
  bodyText: "We noticed a new sign-in to your GitHub account.",
  threadId: "thread-3",
  ccEmails: [] as string[],
  folderId: "inbox",
  scheduledAt: undefined as bigint | undefined,
  sentAt: undefined as bigint | undefined,
};

const sampleEmail4 = {
  id: "email-4",
  attachmentIds: [] as string[],
  fromEmail: "priya.patel@design.co",
  subject: "Design system update — new tokens + component library v2",
  isStarred: false,
  isImportant: true,
  labels: ["label-work"],
  createdAt: NOW - BigInt(21_600_000_000_000),
  isRead: false,
  toEmails: ["john.doe@mailflow.com"],
  bccEmails: [] as string[],
  fromName: "Priya Patel",
  isMuted: false,
  bodyHtml: "<p>Hey team,</p><p>Component library v2 is now live.</p>",
  bodyText: "Hey team,\nComponent library v2 is now live.",
  threadId: "thread-4",
  ccEmails: [] as string[],
  folderId: "inbox",
  scheduledAt: undefined as bigint | undefined,
  sentAt: undefined as bigint | undefined,
};

const sampleEmail5 = {
  id: "email-5",
  attachmentIds: [] as string[],
  fromEmail: "john.doe@mailflow.com",
  subject: "Project Kickoff — MailFlow Platform v3",
  isStarred: false,
  isImportant: false,
  labels: [] as string[],
  createdAt: NOW - BigInt(86_400_000_000_000),
  isRead: true,
  toEmails: ["sarah.chen@acmecorp.com", "priya.patel@design.co"],
  bccEmails: [] as string[],
  fromName: "John Doe",
  isMuted: false,
  bodyHtml: "<p>Hi all,</p><p>Looking forward to kicking off the MailFlow v3 project next week!</p>",
  bodyText: "Hi all,\nLooking forward to kicking off the MailFlow v3 project next week!",
  threadId: "thread-5",
  ccEmails: [] as string[],
  folderId: "sent",
  scheduledAt: undefined as bigint | undefined,
  sentAt: NOW - BigInt(86_400_000_000_000),
};

const sampleDomain = {
  id: "domain-1",
  mxRecord: "10 mail.mailflow.com",
  domain: "mailflow.com",
  createdAt: YESTERDAY,
  spfRecord: "v=spf1 include:mailflow.com ~all",
  isVerified: true,
  isDefault: true,
  dkimRecord: "v=DKIM1; k=rsa; p=MIGfMA0...",
  dmarcRecord: "v=DMARC1; p=none; rua=mailto:admin@mailflow.com",
};

const sampleDomain2 = {
  id: "domain-2",
  mxRecord: "10 mail.acmecorp.com",
  domain: "acmecorp.com",
  createdAt: YESTERDAY,
  spfRecord: "v=spf1 include:acmecorp.com ~all",
  isVerified: false,
  isDefault: false,
  dkimRecord: "",
  dmarcRecord: "",
};

const sampleGroup = {
  id: "group-1",
  aliasEmail: "support@mailflow.com",
  name: "Support Team",
  createdAt: YESTERDAY,
  description: "Customer support team",
  memberIds: ["user-1", "user-2"],
};

const sampleGroup2 = {
  id: "group-2",
  aliasEmail: "engineering@mailflow.com",
  name: "Engineering",
  createdAt: YESTERDAY,
  description: "Product engineering team",
  memberIds: ["user-1"],
};

const sampleLabel = {
  id: "label-work",
  userId: "user-1",
  name: "Work",
  color: "#4A90E2",
};

const sampleLabel2 = {
  id: "label-personal",
  userId: "user-1",
  name: "Personal",
  color: "#7ED321",
};

const sampleNotification = {
  id: "notif-1",
  title: "New message from Sarah Chen",
  notifType: NotificationType.NewEmail,
  userId: "user-1",
  createdAt: NOW - BigInt(3_600_000_000_000),
  isRead: false,
  message: "Re: Q4 Budget Review — Action Items",
};

const sampleNotification2 = {
  id: "notif-2",
  title: "Security Alert",
  notifType: NotificationType.SecurityAlert,
  userId: "user-1",
  createdAt: NOW - BigInt(7_200_000_000_000),
  isRead: true,
  message: "New sign-in detected from Chrome on macOS",
};

const sampleLoginLog = {
  id: "log-1",
  userId: "user-1",
  loginAt: YESTERDAY,
  success: true,
  userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/120.0.0.0",
  ipAddress: "192.168.1.100",
};

const sampleAuditLog = {
  id: "audit-1",
  action: "USER_LOGIN",
  userId: "user-1",
  timestamp: YESTERDAY,
  details: "Successful login from 192.168.1.100",
  ipAddress: "192.168.1.100",
};

const sampleFilterRule = {
  id: "rule-1",
  userId: "user-1",
  name: "Move newsletters",
  actions: [{ value: "promotions", actionType: FilterActionType.MoveToFolder }],
  isEnabled: true,
  conditions: [{ field: FilterField.Subject, value: "newsletter", operator: FilterOperator.Contains }],
};

// Build a full User from PublicUser for lock/suspend returns
function toUser(u: PublicUser): User {
  return { ...u, sessionToken: "", passwordHash: "[hashed]" };
}

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => {},
  // ─── Auth ───────────────────────────────────────────────────────────────────
  loginWithPassword: async (email: string, password: string) => {
    const expectedPw = mockCredentials[email];
    if (!expectedPw || expectedPw !== password) {
      return { __kind__: "err", err: "Invalid email or password" };
    }
    const user = mockUsers.find((u) => u.email === email);
    if (!user) return { __kind__: "err", err: "User not found" };
    if (user.status === UserStatus.Locked)
      return { __kind__: "err", err: "Account is locked. Contact your administrator." };
    if (user.status === UserStatus.Suspended)
      return { __kind__: "err", err: "Account is suspended." };
    return { __kind__: "ok", ok: { token: MOCK_TOKEN, user } };
  },

  validateSession: async (token: string) => {
    if (token !== MOCK_TOKEN)
      return { __kind__: "err", err: "Invalid session" };
    const user = mockUsers.find((u) => u.email === mockAdminEmail) ?? mockUsers[0];
    return { __kind__: "ok", ok: user };
  },

  logout: async () => undefined,

  changePassword: async (_token: string, currentPassword: string, newPassword: string) => {
    const user = mockUsers.find((u) => u.email === mockAdminEmail) ?? mockUsers[0];
    const stored = mockCredentials[user.email];
    if (stored !== currentPassword) return { __kind__: "err", err: "Current password is incorrect" };
    mockCredentials[user.email] = newPassword;
    // clear mustChangePassword flag
    mockUsers = mockUsers.map((u) =>
      u.email === user.email ? { ...u, mustChangePassword: false } : u
    );
    return { __kind__: "ok", ok: null };
  },

  requestPasswordReset: async (email: string, reason: string) => {
    const user = mockUsers.find((u) => u.email === email);
    if (!user) return { __kind__: "err", err: "User not found" };
    mockPasswordResets.push({
      id: `reset-${Date.now()}`,
      status: PasswordResetStatus.Pending,
      userId: user.id,
      requestNote: reason,
      requestedAt: BigInt(Date.now()) * BigInt(1_000_000),
      resolvedAt: undefined,
    });
    return { __kind__: "ok", ok: null };
  },

  // ─── Admin: Users ───────────────────────────────────────────────────────────
  adminCreateUser: async (_adminToken: string, email: string, displayName: string, tempPassword: string, role: UserRole) => {
    const existing = mockUsers.find((u) => u.email === email);
    if (existing) return { __kind__: "err", err: "Email already in use" };
    const newUser: PublicUser = {
      id: `user-${Date.now()}`,
      status: UserStatus.Active,
      vacationMessage: "",
      theme: "light",
      signature: "",
      displayName,
      lastLoginAt: BigInt(0),
      storageUsed: BigInt(0),
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      role,
      email,
      principalId: "",
      vacationEnabled: false,
      mustChangePassword: true,
      storageQuota: BigInt(5_000_000_000),
    };
    mockUsers.push(newUser);
    mockCredentials[email] = tempPassword;
    return { __kind__: "ok", ok: newUser };
  },

  adminChangeUserPassword: async (_adminToken: string, userId: string, tempPassword: string) => {
    const user = mockUsers.find((u) => u.id === userId);
    if (!user) return { __kind__: "err", err: "User not found" };
    mockCredentials[user.email] = tempPassword;
    mockUsers = mockUsers.map((u) =>
      u.id === userId ? { ...u, mustChangePassword: true } : u
    );
    return { __kind__: "ok", ok: null };
  },

  adminUpdateOwnCredentials: async (_adminToken: string, newEmail: string | null, currPassword: string, newPassword: string | null) => {
    const user = mockUsers.find((u) => u.email === mockAdminEmail);
    if (!user) return { __kind__: "err", err: "Admin not found" };
    if (mockCredentials[mockAdminEmail] !== currPassword)
      return { __kind__: "err", err: "Current password is incorrect" };
    if (newEmail) {
      mockCredentials[newEmail] = mockCredentials[mockAdminEmail];
      delete mockCredentials[mockAdminEmail];
      mockUsers = mockUsers.map((u) =>
        u.id === user.id ? { ...u, email: newEmail } : u
      );
      mockAdminEmail = newEmail;
    }
    if (newPassword) {
      mockCredentials[mockAdminEmail] = newPassword;
    }
    return { __kind__: "ok", ok: null };
  },

  suspendUser: async (_adminToken: string, userId: string) => {
    const user = mockUsers.find((u) => u.id === userId);
    if (!user) return { __kind__: "err", err: "User not found" };
    mockUsers = mockUsers.map((u) =>
      u.id === userId ? { ...u, status: UserStatus.Suspended } : u
    );
    return { __kind__: "ok", ok: toUser({ ...user, status: UserStatus.Suspended }) };
  },

  lockUser: async (_adminToken: string, userId: string) => {
    const user = mockUsers.find((u) => u.id === userId);
    if (!user) return { __kind__: "err", err: "User not found" };
    mockUsers = mockUsers.map((u) =>
      u.id === userId ? { ...u, status: UserStatus.Locked } : u
    );
    return { __kind__: "ok", ok: toUser({ ...user, status: UserStatus.Locked }) };
  },

  unlockUser: async (_adminToken: string, userId: string) => {
    const user = mockUsers.find((u) => u.id === userId);
    if (!user) return { __kind__: "err", err: "User not found" };
    mockUsers = mockUsers.map((u) =>
      u.id === userId ? { ...u, status: UserStatus.Active } : u
    );
    return { __kind__: "ok", ok: toUser({ ...user, status: UserStatus.Active }) };
  },

  deleteUser: async (_adminToken: string, userId: string) => {
    mockUsers = mockUsers.filter((u) => u.id !== userId);
    return { __kind__: "ok", ok: null };
  },

  updateUser: async (_adminToken: string, input: User) => {
    mockUsers = mockUsers.map((u) =>
      u.id === input.id ? { ...u, ...input } : u
    );
    return { __kind__: "ok", ok: input };
  },

  getUsers: async () => mockUsers,
  getUserById: async (userId: string) => mockUsers.find((u) => u.id === userId) ?? null,

  // ─── Admin: Stats / Settings ─────────────────────────────────────────────
  getAdminStats: async (_adminToken: string) => ({
    activeUsers: BigInt(mockUsers.filter((u) => u.status === UserStatus.Active).length),
    totalEmails: BigInt(1847),
    totalDomains: BigInt(2),
    emailsSentToday: BigInt(63),
    totalUsers: BigInt(mockUsers.length),
    suspendedUsers: BigInt(mockUsers.filter((u) => u.status === UserStatus.Suspended).length),
    spamReports: BigInt(12),
    lockedUsers: BigInt(mockUsers.filter((u) => u.status === UserStatus.Locked).length),
    totalGroups: BigInt(2),
  }),

  getAppSettings: async () => ({
    primaryColor: "#1a73e8",
    logoUrl: "",
    allowThemeChange: true,
    brandName: "MailFlow",
    defaultTheme: "light",
  }),

  setAppSettings: async () => ({ __kind__: "ok", ok: null }),
  setOpenAIApiKey: async () => ({ __kind__: "ok", ok: null }),

  // ─── Password Resets ─────────────────────────────────────────────────────
  getPasswordResetRequests: async () => mockPasswordResets,

  resolvePasswordResetRequest: async (_adminToken: string, requestId: string, newStatus: PasswordResetStatus) => {
    const req = mockPasswordResets.find((r) => r.id === requestId);
    if (!req) return { __kind__: "err", err: "Request not found" };
    Object.assign(req, { status: newStatus, resolvedAt: BigInt(Date.now()) * BigInt(1_000_000) });
    return { __kind__: "ok", ok: req };
  },

  // ─── Groups ──────────────────────────────────────────────────────────────
  getGroups: async () => [sampleGroup, sampleGroup2],
  createGroup: async (_adminToken: string, input) => ({ __kind__: "ok", ok: input }),
  updateGroup: async (_adminToken: string, input) => ({ __kind__: "ok", ok: input }),
  deleteGroup: async (_adminToken: string, _groupId: string) => ({ __kind__: "ok", ok: null }),

  // ─── Domains ─────────────────────────────────────────────────────────────
  getDomains: async () => [sampleDomain, sampleDomain2],
  createDomain: async (_adminToken: string, input) => ({ __kind__: "ok", ok: input }),
  updateDomain: async (_adminToken: string, input) => ({ __kind__: "ok", ok: input }),
  deleteDomain: async (_adminToken: string, _domainId: string) => ({ __kind__: "ok", ok: null }),

  // ─── Emails ──────────────────────────────────────────────────────────────
  getEmails: async (_userId, folderId) => {
    const allEmails = [sampleEmail1, sampleEmail2, sampleEmail3, sampleEmail4, sampleEmail5];
    const filtered = ["inbox", "sent"].includes(folderId)
      ? allEmails.filter((e) => e.folderId === folderId)
      : allEmails.slice(0, 4);
    const items = filtered.length > 0 ? filtered : allEmails.slice(0, 4);
    return { total: BigInt(items.length), page: BigInt(1), limit: BigInt(20), items };
  },
  getEmailById: async () => sampleEmail1,
  sendEmail: async (input) => ({ __kind__: "ok", ok: input }),
  deleteEmail: async () => ({ __kind__: "ok", ok: null }),
  updateEmail: async (input) => ({ __kind__: "ok", ok: input }),

  // ─── Labels ──────────────────────────────────────────────────────────────
  getLabels: async () => [sampleLabel, sampleLabel2],
  createLabel: async (input) => ({ __kind__: "ok", ok: input }),
  deleteLabel: async () => ({ __kind__: "ok", ok: null }),

  // ─── Filter Rules ────────────────────────────────────────────────────────
  getFilterRules: async () => [sampleFilterRule],
  createFilterRule: async (input) => ({ __kind__: "ok", ok: input }),
  deleteFilterRule: async () => ({ __kind__: "ok", ok: null }),

  // ─── Notifications ───────────────────────────────────────────────────────
  getNotifications: async () => [sampleNotification, sampleNotification2],
  markNotificationRead: async () => ({ __kind__: "ok", ok: null }),

  // ─── Logs ────────────────────────────────────────────────────────────────
  getLoginLogs: async () => [sampleLoginLog],
  getAuditLogs: async () => [sampleAuditLog],

  // ─── Misc ────────────────────────────────────────────────────────────────
  createSpamReport: async () => ({
    __kind__: "ok",
    ok: { id: "spam-1", emailId: "email-1", createdAt: NOW, reportedBy: "user-1", reason: "Unsolicited email" },
  }),
  assignCallerUserRole: async () => undefined,
  getCallerUserRole: async () => UserRole__1.admin,
  isCallerAdmin: async () => true,
  isOpenAIConfigured: async () => false,

  getUsersPublic: async () => mockUsers.map((u) => ({
    userId: u.id,
    email: u.email,
    displayName: u.displayName,
  })),
  searchUsers: async (queryText: string) => {
    const lower = queryText.toLowerCase();
    return mockUsers
      .filter(
        (u) =>
          u.email.toLowerCase().includes(lower) ||
          u.displayName.toLowerCase().includes(lower),
      )
      .map((u) => ({ userId: u.id, email: u.email, displayName: u.displayName }));
  },
};
