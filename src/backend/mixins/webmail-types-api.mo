import Map     "mo:core/Map";
import Time    "mo:core/Time";
import Runtime "mo:core/Runtime";
import Types   "../types/webmail-types";
import Lib     "../lib/webmail-types";
import Int "mo:core/Int";

/// Public API mixin for the webmail platform.
mixin (
  users         : Map.Map<Types.UserId,       Types.User>,
  emails        : Map.Map<Types.EmailId,      Types.Email>,
  labels        : Map.Map<Types.LabelId,      Types.Label>,
  groups        : Map.Map<Types.GroupId,      Types.Group>,
  domains       : Map.Map<Types.DomainId,     Types.Domain>,
  filterRules   : Map.Map<Types.FilterRuleId, Types.FilterRule>,
  loginLogs     : Map.Map<Types.LogId,        Types.LoginLog>,
  resetRequests : Map.Map<Types.ResetReqId,   Types.PasswordResetRequest>,
  notifications : Map.Map<Types.NotifId,      Types.Notification>,
  auditLogs     : Map.Map<Types.AuditId,      Types.AuditLog>,
  spamReports   : Map.Map<Types.SpamId,       Types.SpamReport>,
  counters      : { var nextUser : Nat; var nextEmail : Nat; var nextLabel : Nat;
                    var nextGroup : Nat; var nextDomain : Nat; var nextFilter : Nat;
                    var nextLog : Nat; var nextReset : Nat; var nextNotif : Nat;
                    var nextAudit : Nat; var nextSpam : Nat },
  aiSettings    : { var openaiApiKey : Text; var isEnabled : Bool },
  appSettings   : { var defaultTheme : Text; var allowThemeChange : Bool;
                    var logoUrl : Text; var brandName : Text; var primaryColor : Text },
  userSalts     : Map.Map<Text, Text>,
  failedAttempts : Map.Map<Text, { var count : Nat; var lastAttempt : Int }>,
  seedState     : { var adminSeeded : Bool },
) {

  // ─── Internal helpers ──────────────────────────────────────────────

  func addAuditEntry(
    userId  : Types.UserId,
    action  : Text,
    details : Text,
  ) {
    let id = "audit-" # debug_show(counters.nextAudit);
    counters.nextAudit += 1;
    auditLogs.add(id, {
      id        = id;
      userId    = userId;
      action    = action;
      details   = details;
      ipAddress = "";
      timestamp = Time.now();
    });
  };

  // ─── Authentication ────────────────────────────────────────────────

  public func loginWithPassword(
    email    : Text,
    password : Text,
  ) : async { #ok : { token : Text; user : Types.PublicUser }; #err : Text } {
    // Rate-limit: max 10 attempts per 15 minutes
    let now = Time.now();
    let window : Int = 15 * 60 * 1_000_000_000; // 15 min in ns
    switch (failedAttempts.get(email)) {
      case (?fa) {
        if (fa.count >= 10 and (now - fa.lastAttempt) < window) {
          return #err("Too many failed login attempts. Please try again later.");
        };
        if ((now - fa.lastAttempt) >= window) {
          fa.count := 0;
        };
      };
      case null {};
    };

    // Find user by email
    let userOpt = users.values().find(func(u : Types.User) : Bool { u.email == email });
    switch (userOpt) {
      case null {
        // increment failed
        switch (failedAttempts.get(email)) {
          case (?fa) { fa.count += 1; fa.lastAttempt := now };
          case null  {
            let fa = { var count = 1 : Nat; var lastAttempt = now };
            failedAttempts.add(email, fa);
          };
        };
        return #err("Invalid email or password");
      };
      case (?u) {
        if (u.status == #Locked)    { return #err("Account is locked") };
        if (u.status == #Suspended) { return #err("Account is suspended") };

        // Verify password
        let salt = switch (userSalts.get(u.id)) {
          case (?s) s;
          case null "";
        };
        if (not Lib.verifyPassword(salt, password, u.passwordHash)) {
          switch (failedAttempts.get(email)) {
            case (?fa) { fa.count += 1; fa.lastAttempt := now };
            case null  {
              let fa = { var count = 1 : Nat; var lastAttempt = now };
              failedAttempts.add(email, fa);
            };
          };
          return #err("Invalid email or password");
        };

        // Clear failed attempts
        failedAttempts.remove(email);

        // Generate session token
        let token = Lib.generateToken(u.id, now);
        let updated = { u with sessionToken = token; lastLoginAt = now };
        users.add(u.id, updated);
        #ok { token = token; user = Lib.toPublicUser(updated) };
      };
    };
  };

  public func validateSession(
    token : Text,
  ) : async { #ok : Types.PublicUser; #err : Text } {
    switch (Lib.getUserByToken(users, token)) {
      case null { #err("Invalid or expired session") };
      case (?u) {
        if (u.status == #Locked)    { return #err("Account is locked") };
        if (u.status == #Suspended) { return #err("Account is suspended") };
        #ok(Lib.toPublicUser(u));
      };
    };
  };

  public func logout(
    token : Text,
  ) : async () {
    switch (Lib.getUserByToken(users, token)) {
      case null {};
      case (?u) {
        users.add(u.id, { u with sessionToken = "" });
      };
    };
  };

  public func changePassword(
    token           : Text,
    currentPassword : Text,
    newPassword     : Text,
  ) : async { #ok; #err : Text } {
    let u = Lib.requireSession(users, token);
    let salt = switch (userSalts.get(u.id)) {
      case (?s) s;
      case null "";
    };
    if (not Lib.verifyPassword(salt, currentPassword, u.passwordHash)) {
      return #err("Current password is incorrect");
    };
    let newSalt = u.id # Time.now().toText();
    let newHash = Lib.hashPassword(newSalt, newPassword);
    userSalts.add(u.id, newSalt);
    users.add(u.id, { u with
      passwordHash       = newHash;
      mustChangePassword = false;
    });
    #ok;
  };

  public func adminChangeUserPassword(
    adminToken   : Text,
    userId       : Types.UserId,
    tempPassword : Text,
  ) : async { #ok; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    switch (users.get(userId)) {
      case null { #err("User not found: " # userId) };
      case (?u) {
        let newSalt = u.id # Time.now().toText();
        let newHash = Lib.hashPassword(newSalt, tempPassword);
        userSalts.add(u.id, newSalt);
        users.add(u.id, { u with
          passwordHash       = newHash;
          mustChangePassword = true;
        });
        #ok;
      };
    };
  };

  public func adminUpdateOwnCredentials(
    adminToken   : Text,
    newEmail     : ?Text,
    currPassword : Text,
    newPassword  : ?Text,
  ) : async { #ok; #err : Text } {
    let admin = Lib.requireAdminSession(users, adminToken);
    let salt   = switch (userSalts.get(admin.id)) {
      case (?s) s;
      case null "";
    };
    if (not Lib.verifyPassword(salt, currPassword, admin.passwordHash)) {
      return #err("Current password is incorrect");
    };
    // Validate new email uniqueness
    switch (newEmail) {
      case (?em) {
        let taken = users.values().any(func(u : Types.User) : Bool {
          u.email == em and u.id != admin.id
        });
        if (taken) { return #err("Email already in use") };
      };
      case null {};
    };
    let updEmail = switch (newEmail) {
      case (?em) em;
      case null  admin.email;
    };
    let (updHash, updSalt) = switch (newPassword) {
      case (?np) {
        let ns = admin.id # Time.now().toText();
        (Lib.hashPassword(ns, np), ns);
      };
      case null (admin.passwordHash, salt);
    };
    userSalts.add(admin.id, updSalt);
    users.add(admin.id, { admin with
      email        = updEmail;
      passwordHash = updHash;
    });
    #ok;
  };

  public func requestPasswordReset(
    email  : Text,
    reason : Text,
  ) : async { #ok; #err : Text } {
    let userOpt = users.values().find(func(u : Types.User) : Bool { u.email == email });
    switch (userOpt) {
      case null { #err("No user found with that email") };
      case (?u) {
        let id = "reset-" # debug_show(counters.nextReset);
        counters.nextReset += 1;
        resetRequests.add(id, {
          id          = id;
          userId      = u.id;
          requestNote = reason;
          status      = #Pending;
          requestedAt = Time.now();
          resolvedAt  = null;
        });
        #ok;
      };
    };
  };

  // ─── User Management (admin token-gated) ──────────────────────────

  public func adminCreateUser(
    adminToken   : Text,
    email        : Text,
    displayName  : Text,
    tempPassword : Text,
    role         : Types.UserRole,
  ) : async { #ok : Types.PublicUser; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    let exists = users.values().any(func(u : Types.User) : Bool { u.email == email });
    if (exists) { return #err("Email already in use: " # email) };
    let id   = "user-" # debug_show(counters.nextUser);
    counters.nextUser += 1;
    let newSalt = id # Time.now().toText();
    let hash    = Lib.hashPassword(newSalt, tempPassword);
    let now     = Time.now();
    let newUser : Types.User = {
      id                 = id;
      principalId        = "";
      email              = email;
      displayName        = displayName;
      role               = role;
      status             = #Active;
      storageUsed        = 0;
      storageQuota       = 5_368_709_120; // 5 GB
      theme              = "light";
      signature          = "";
      vacationEnabled    = false;
      vacationMessage    = "";
      createdAt          = now;
      lastLoginAt        = 0;
      passwordHash       = hash;
      mustChangePassword = true;
      sessionToken       = "";
    };
    userSalts.add(id, newSalt);
    users.add(id, newUser);
    addAuditEntry(id, "adminCreateUser", email);
    #ok(Lib.toPublicUser(newUser));
  };

  public func deleteUser(
    adminToken : Text,
    userId     : Types.UserId,
  ) : async { #ok; #err : Text } {
    let admin = Lib.requireAdminSession(users, adminToken);
    let result = Lib.deleteUser(users, userId);
    switch (result) {
      case (#ok) { addAuditEntry(admin.id, "deleteUser", userId) };
      case (#err _) {};
    };
    result;
  };

  public func updateUser(
    adminToken : Text,
    input      : Types.User,
  ) : async { #ok : Types.User; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.updateUser(users, input);
  };

  public func suspendUser(
    adminToken : Text,
    userId     : Types.UserId,
  ) : async { #ok : Types.User; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.suspendUser(users, userId);
  };

  public func lockUser(
    adminToken : Text,
    userId     : Types.UserId,
  ) : async { #ok : Types.User; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.lockUser(users, userId);
  };

  public func unlockUser(
    adminToken : Text,
    userId     : Types.UserId,
  ) : async { #ok : Types.User; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.unlockUser(users, userId);
  };

  public query func getUsers() : async [Types.PublicUser] {
    users.values().map<Types.User, Types.PublicUser>(Lib.toPublicUser).toArray();
  };

  /// Returns simplified user info for autocomplete — accessible by any caller.
  public query func getUsersPublic() : async [Lib.UserSuggestion] {
    users.values()
      .filter(func(u : Types.User) : Bool { u.status == #Active })
      .map<Types.User, Lib.UserSuggestion>(func(u) {
        { email = u.email; displayName = u.displayName; userId = u.id }
      })
      .toArray();
  };

  /// Search users by partial email or display name for To-field autocomplete.
  public query func searchUsers(
    queryText : Text,
  ) : async [Lib.UserSuggestion] {
    Lib.searchUsers(users, queryText);
  };

  public query func getUserById(
    userId : Types.UserId,
  ) : async ?Types.PublicUser {
    switch (users.get(userId)) {
      case null null;
      case (?u) ?Lib.toPublicUser(u);
    };
  };

  // ─── Email Operations ─────────────────────────────────────────────

  public shared ({ caller }) func sendEmail(
    input : Types.Email
  ) : async { #ok : Types.Email; #err : Text } {
    ignore caller;
    Lib.sendEmail(emails, users, counters, input);
  };

  public query func getEmails(
    userId   : Types.UserId,
    folderId : Text,
    page     : Types.PageRequest,
  ) : async Types.PagedResult<Types.Email> {
    // Resolve userId → email address so we can match against fromEmail / toEmails
    let userEmail : Text = switch (users.get(userId)) {
      case (?u) u.email;
      case null "";
    };
    let all = emails.values().filter(func(e : Types.Email) : Bool {
      e.folderId == folderId and (
        e.fromEmail == userEmail or
        e.toEmails.find<Text>(func(to : Text) : Bool { to == userEmail }) != null or
        e.ccEmails.find<Text>(func(cc : Text) : Bool { cc == userEmail }) != null or
        e.bccEmails.find<Text>(func(bcc : Text) : Bool { bcc == userEmail }) != null
      )
    }).toArray();
    let total = all.size();
    let start = page.page * page.limit;
    let end_  = if (start + page.limit > total) total else start + page.limit;
    let slice = if (start >= total) [] else {
      all.sliceToArray(start, end_);
    };
    { items = slice; total = total; page = page.page; limit = page.limit };
  };

  public query func getEmailById(
    emailId : Types.EmailId
  ) : async ?Types.Email {
    emails.get(emailId);
  };

  public shared ({ caller }) func updateEmail(
    input : Types.Email
  ) : async { #ok : Types.Email; #err : Text } {
    ignore caller;
    Lib.updateEmail(emails, input);
  };

  public shared ({ caller }) func deleteEmail(
    emailId : Types.EmailId
  ) : async { #ok; #err : Text } {
    ignore caller;
    Lib.deleteEmail(emails, emailId);
  };

  // ─── Labels ───────────────────────────────────────────────────────

  public shared ({ caller }) func createLabel(
    input : Types.Label
  ) : async { #ok : Types.Label; #err : Text } {
    ignore caller;
    Lib.createLabel(labels, counters, input);
  };

  public query func getLabels(
    userId : Types.UserId
  ) : async [Types.Label] {
    labels.values().filter(func(l) { l.userId == userId }).toArray();
  };

  public shared ({ caller }) func deleteLabel(
    labelId : Types.LabelId
  ) : async { #ok; #err : Text } {
    ignore caller;
    switch (labels.get(labelId)) {
      case null { #err("Label not found") };
      case (?_) { labels.remove(labelId); #ok };
    };
  };

  // ─── Groups ───────────────────────────────────────────────────────

  public func createGroup(
    adminToken : Text,
    input      : Types.Group,
  ) : async { #ok : Types.Group; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.createGroup(groups, counters, input);
  };

  public query func getGroups() : async [Types.Group] {
    groups.values().toArray();
  };

  public func updateGroup(
    adminToken : Text,
    input      : Types.Group,
  ) : async { #ok : Types.Group; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.updateGroup(groups, input);
  };

  public func deleteGroup(
    adminToken : Text,
    groupId    : Types.GroupId,
  ) : async { #ok; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    switch (groups.get(groupId)) {
      case null { #err("Group not found") };
      case (?_) { groups.remove(groupId); #ok };
    };
  };

  // ─── Domains ──────────────────────────────────────────────────────

  public func createDomain(
    adminToken : Text,
    input      : Types.Domain,
  ) : async { #ok : Types.Domain; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.createDomain(domains, counters, input);
  };

  public query func getDomains() : async [Types.Domain] {
    domains.values().toArray();
  };

  public func updateDomain(
    adminToken : Text,
    input      : Types.Domain,
  ) : async { #ok : Types.Domain; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.updateDomain(domains, input);
  };

  public func deleteDomain(
    adminToken : Text,
    domainId   : Types.DomainId,
  ) : async { #ok; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    switch (domains.get(domainId)) {
      case null { #err("Domain not found") };
      case (?_) { domains.remove(domainId); #ok };
    };
  };

  // ─── Filter Rules ─────────────────────────────────────────────────

  public shared ({ caller }) func createFilterRule(
    input : Types.FilterRule
  ) : async { #ok : Types.FilterRule; #err : Text } {
    ignore caller;
    Lib.createFilterRule(filterRules, counters, input);
  };

  public query func getFilterRules(
    userId : Types.UserId
  ) : async [Types.FilterRule] {
    filterRules.values().filter(func(r) { r.userId == userId }).toArray();
  };

  public shared ({ caller }) func deleteFilterRule(
    ruleId : Types.FilterRuleId
  ) : async { #ok; #err : Text } {
    ignore caller;
    switch (filterRules.get(ruleId)) {
      case null { #err("Filter rule not found") };
      case (?_) { filterRules.remove(ruleId); #ok };
    };
  };

  // ─── Login Logs ───────────────────────────────────────────────────

  public query func getLoginLogs(
    userId : Types.UserId
  ) : async [Types.LoginLog] {
    loginLogs.values().filter(func(l) { l.userId == userId }).toArray();
  };

  // ─── Password Reset ───────────────────────────────────────────────

  public query func getPasswordResetRequests() : async [Types.PasswordResetRequest] {
    resetRequests.values().toArray();
  };

  public func resolvePasswordResetRequest(
    adminToken : Text,
    requestId  : Types.ResetReqId,
    newStatus  : Types.PasswordResetStatus,
  ) : async { #ok : Types.PasswordResetRequest; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.resolvePasswordResetRequest(resetRequests, requestId, newStatus);
  };

  // ─── Notifications ────────────────────────────────────────────────

  public query func getNotifications(
    userId : Types.UserId
  ) : async [Types.Notification] {
    notifications.values().filter(func(n) { n.userId == userId }).toArray();
  };

  public shared ({ caller }) func markNotificationRead(
    notifId : Types.NotifId
  ) : async { #ok; #err : Text } {
    ignore caller;
    Lib.markNotificationRead(notifications, notifId);
  };

  // ─── Audit Logs ───────────────────────────────────────────────────

  public query func getAuditLogs(
    userId : Types.UserId
  ) : async [Types.AuditLog] {
    auditLogs.values().filter(func(l) { l.userId == userId }).toArray();
  };

  // ─── Spam Reports ─────────────────────────────────────────────────

  public shared ({ caller }) func createSpamReport(
    input : Types.SpamReport
  ) : async { #ok : Types.SpamReport; #err : Text } {
    ignore caller;
    let id = "spam-" # debug_show(counters.nextSpam);
    counters.nextSpam += 1;
    let stored = { input with id = id; createdAt = Time.now() };
    spamReports.add(id, stored);
    #ok stored;
  };

  // ─── AI / OpenAI settings ─────────────────────────────────────────

  public func setOpenAIApiKey(
    adminToken : Text,
    key        : Text,
  ) : async { #ok; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    aiSettings.openaiApiKey := key;
    aiSettings.isEnabled    := key != "";
    #ok;
  };

  public query func isOpenAIConfigured() : async Bool {
    aiSettings.isEnabled and aiSettings.openaiApiKey != "";
  };

  // ─── App Settings ─────────────────────────────────────────────────

  public func setAppSettings(
    adminToken : Text,
    input      : Types.AppSettings,
  ) : async { #ok; #err : Text } {
    ignore Lib.requireAdminSession(users, adminToken);
    appSettings.defaultTheme     := input.defaultTheme;
    appSettings.allowThemeChange := input.allowThemeChange;
    appSettings.logoUrl          := input.logoUrl;
    appSettings.brandName        := input.brandName;
    appSettings.primaryColor     := input.primaryColor;
    #ok;
  };

  public query func getAppSettings() : async Types.AppSettings {
    {
      defaultTheme     = appSettings.defaultTheme;
      allowThemeChange = appSettings.allowThemeChange;
      logoUrl          = appSettings.logoUrl;
      brandName        = appSettings.brandName;
      primaryColor     = appSettings.primaryColor;
    };
  };

  // ─── Admin Analytics ──────────────────────────────────────────────

  public func getAdminStats(
    adminToken : Text,
  ) : async Types.AdminStats {
    ignore Lib.requireAdminSession(users, adminToken);
    Lib.computeAdminStats(users, emails, spamReports, groups, domains);
  };
};
