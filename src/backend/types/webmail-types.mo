import Map "mo:core/Map";

module {

  // ─── Shared Primitives ────────────────────────────────────────────
  public type UserId    = Text;   // Principal.toText()
  public type EmailId   = Text;
  public type LabelId   = Text;
  public type GroupId   = Text;
  public type DomainId  = Text;
  public type FilterRuleId = Text;
  public type LogId     = Text;
  public type NotifId   = Text;
  public type AuditId   = Text;
  public type SpamId    = Text;
  public type AttachId  = Text;
  public type ResetReqId = Text;
  public type Timestamp = Int;   // nanoseconds (Time.now())

  // ─── Enumerations ─────────────────────────────────────────────────
  public type UserRole = { #User; #Admin };

  public type UserStatus = { #Active; #Suspended; #Locked };

  public type EmailFolder = {
    #Inbox;
    #Sent;
    #Drafts;
    #Spam;
    #Trash;
    #Starred;
    #Important;
    #Scheduled;
    #Custom : Text;
  };

  public type PasswordResetStatus = { #Pending; #Approved; #Rejected };

  public type NotificationType = { #NewEmail; #SecurityAlert; #AdminAlert };

  public type FilterField    = { #From; #To; #Subject; #Body };
  public type FilterOperator = { #Contains; #Equals; #StartsWith };
  public type FilterActionType = {
    #MoveToFolder;
    #AddLabel;
    #MarkRead;
    #StarEmail;
    #DeleteEmail;
  };

  // ─── Core Domain Types ────────────────────────────────────────────

  public type User = {
    id                : UserId;
    principalId       : Text;
    email             : Text;
    displayName       : Text;
    role              : UserRole;
    status            : UserStatus;
    storageUsed       : Nat;
    storageQuota      : Nat;
    theme             : Text;
    signature         : Text;
    vacationEnabled   : Bool;
    vacationMessage   : Text;
    createdAt         : Timestamp;
    lastLoginAt       : Timestamp;
    passwordHash      : Text;  // SHA256(salt # password), NEVER plaintext
    mustChangePassword: Bool;  // true for new temp-password users
    sessionToken      : Text;  // active session token; "" when logged out
  };

  /// Safe version of User returned to frontend — no hash, no token.
  public type PublicUser = {
    id                : UserId;
    principalId       : Text;
    email             : Text;
    displayName       : Text;
    role              : UserRole;
    status            : UserStatus;
    storageUsed       : Nat;
    storageQuota      : Nat;
    theme             : Text;
    signature         : Text;
    vacationEnabled   : Bool;
    vacationMessage   : Text;
    createdAt         : Timestamp;
    lastLoginAt       : Timestamp;
    mustChangePassword: Bool;
  };

  public type Email = {
    id            : EmailId;
    fromEmail     : Text;
    fromName      : Text;
    toEmails      : [Text];
    ccEmails      : [Text];
    bccEmails     : [Text];
    subject       : Text;
    bodyHtml      : Text;
    bodyText      : Text;
    attachmentIds : [AttachId];
    labels        : [LabelId];
    folderId      : Text;
    isRead        : Bool;
    isStarred     : Bool;
    isImportant   : Bool;
    isMuted       : Bool;
    threadId      : Text;
    scheduledAt   : ?Timestamp;
    sentAt        : ?Timestamp;
    createdAt     : Timestamp;
  };

  public type Label = {
    id     : LabelId;
    name   : Text;
    color  : Text;
    userId : UserId;
  };

  public type Group = {
    id          : GroupId;
    name        : Text;
    aliasEmail  : Text;
    memberIds   : [UserId];
    description : Text;
    createdAt   : Timestamp;
  };

  public type Domain = {
    id          : DomainId;
    domain      : Text;
    isDefault   : Bool;
    isVerified  : Bool;
    mxRecord    : Text;
    spfRecord   : Text;
    dkimRecord  : Text;
    dmarcRecord : Text;
    createdAt   : Timestamp;
  };

  public type FilterCondition = {
    field    : FilterField;
    operator : FilterOperator;
    value    : Text;
  };

  public type FilterAction = {
    actionType : FilterActionType;
    value      : Text;
  };

  public type FilterRule = {
    id         : FilterRuleId;
    userId     : UserId;
    name       : Text;
    conditions : [FilterCondition];
    actions    : [FilterAction];
    isEnabled  : Bool;
  };

  public type LoginLog = {
    id        : LogId;
    userId    : UserId;
    ipAddress : Text;
    userAgent : Text;
    loginAt   : Timestamp;
    success   : Bool;
  };

  public type PasswordResetRequest = {
    id          : ResetReqId;
    userId      : UserId;
    requestNote : Text;
    status      : PasswordResetStatus;
    requestedAt : Timestamp;
    resolvedAt  : ?Timestamp;
  };

  public type Notification = {
    id        : NotifId;
    userId    : UserId;
    notifType : NotificationType;
    title     : Text;
    message   : Text;
    isRead    : Bool;
    createdAt : Timestamp;
  };

  public type AuditLog = {
    id        : AuditId;
    userId    : UserId;
    action    : Text;
    details   : Text;
    ipAddress : Text;
    timestamp : Timestamp;
  };

  public type SpamReport = {
    id         : SpamId;
    emailId    : EmailId;
    reportedBy : UserId;
    reason     : Text;
    createdAt  : Timestamp;
  };

  // ─── Settings ─────────────────────────────────────────────────────

  public type AISettings = {
    openaiApiKey : Text;
    isEnabled    : Bool;
  };

  public type AppSettings = {
    defaultTheme      : Text;
    allowThemeChange  : Bool;
    logoUrl           : Text;
    brandName         : Text;
    primaryColor      : Text;
  };

  // ─── Admin Stats ──────────────────────────────────────────────────

  public type AdminStats = {
    totalUsers     : Nat;
    activeUsers    : Nat;
    suspendedUsers : Nat;
    lockedUsers    : Nat;
    totalEmails    : Nat;
    emailsSentToday: Nat;
    spamReports    : Nat;
    totalGroups    : Nat;
    totalDomains   : Nat;
  };

  // ─── Pagination ───────────────────────────────────────────────────

  public type PageRequest = {
    page  : Nat;
    limit : Nat;
  };

  public type PagedResult<T> = {
    items : [T];
    total : Nat;
    page  : Nat;
    limit : Nat;
  };
};
