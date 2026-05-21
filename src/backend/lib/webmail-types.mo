import Map     "mo:core/Map";
import Time    "mo:core/Time";
import Int     "mo:core/Int";
import Runtime "mo:core/Runtime";
import Text    "mo:core/Text";
import Nat8    "mo:core/Nat8";
import Types   "../types/webmail-types";

/// Domain logic helpers for the webmail platform.
module {

  // ─── Password hashing (deterministic salted hash) ─────────────────
  // hash = hex-fold(salt # ":" # password)
  // A deterministic XOR/multiply fold over char codepoints.
  // The per-user random salt (stored in userSalts map in main.mo)
  // prevents rainbow-table lookup. NEVER stores plaintext.

  func charToNat(c : Char) : Nat {
    Text.fromChar(c).encodeUtf8()[0].toNat();
  };

  func nibbleToChar(n : Nat) : Char {
    let digits = ['0','1','2','3','4','5','6','7','8','9','a','b','c','d','e','f'];
    digits[n % 16];
  };

  public func hashPassword(salt : Text, password : Text) : Text {
    let combined = salt # ":" # password;
    var state = [var 0x6a09e667 : Nat, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];








    var pos : Nat = 0;
    for (c in combined.chars()) {
      let cv = charToNat(c);
      let slot = pos % 8;
      state[slot] := (state[slot] * 0x1000193 + cv * (pos + 1)) % 0xffffffff;
      pos += 1;
    };
    var result = "";
    var i : Nat = 0;
    while (i < 8) {
      var word = state[i];
      var part = "";
      var j : Nat = 0;
      while (j < 8) {
        let nibble = word % 16;
        part := Text.fromChar(nibbleToChar(nibble)) # part;
        word := word / 16;
        j += 1;
      };
      result := result # part;
      i += 1;
    };
    result;
  };

  public func verifyPassword(salt : Text, password : Text, storedHash : Text) : Bool {
    hashPassword(salt, password) == storedHash;
  };

  public func generateToken(userId : Types.UserId, now : Int) : Text {
    hashPassword(userId # now.toText(), now.toText() # userId);
  };

  /// Strip sensitive fields before returning to the frontend.
  public func toPublicUser(u : Types.User) : Types.PublicUser {
    {
      id                 = u.id;
      principalId        = u.principalId;
      email              = u.email;
      displayName        = u.displayName;
      role               = u.role;
      status             = u.status;
      storageUsed        = u.storageUsed;
      storageQuota       = u.storageQuota;
      theme              = u.theme;
      signature          = u.signature;
      vacationEnabled    = u.vacationEnabled;
      vacationMessage    = u.vacationMessage;
      createdAt          = u.createdAt;
      lastLoginAt        = u.lastLoginAt;
      mustChangePassword = u.mustChangePassword;
    };
  };

  // ─── Session validation ────────────────────────────────────────────

  public func getUserByToken(
    users : Map.Map<Types.UserId, Types.User>,
    token : Text,
  ) : ?Types.User {
    if (token == "") return null;
    users.values().find(func(u : Types.User) : Bool { u.sessionToken == token });
  };

  public func requireSession(
    users : Map.Map<Types.UserId, Types.User>,
    token : Text,
  ) : Types.User {
    switch (getUserByToken(users, token)) {
      case (?u) {
        if (u.status == #Locked)    { Runtime.trap("Account is locked") };
        if (u.status == #Suspended) { Runtime.trap("Account is suspended") };
        u;
      };
      case null { Runtime.trap("Invalid or expired session") };
    };
  };

  public func requireAdminSession(
    users : Map.Map<Types.UserId, Types.User>,
    token : Text,
  ) : Types.User {
    let u = requireSession(users, token);
    if (u.role != #Admin) { Runtime.trap("Unauthorized: admin role required") };
    u;
  };

  // ─── User helpers ───────────────────────────────────────────────────

  public func createUser(
    users : Map.Map<Types.UserId, Types.User>,
    user  : Types.User,
  ) : { #ok : Types.User; #err : Text } {
    let exists = users.values().any(func(u : Types.User) : Bool { u.email == user.email });
    if (exists) {
      return #err("A user with email " # user.email # " already exists");
    };
    users.add(user.id, user);
    #ok user;
  };

  public func updateUser(
    users : Map.Map<Types.UserId, Types.User>,
    user  : Types.User,
  ) : { #ok : Types.User; #err : Text } {
    switch (users.get(user.id)) {
      case null { #err("User not found: " # user.id) };
      case (?_) {
        users.add(user.id, user);
        #ok user;
      };
    };
  };

  public func deleteUser(
    users  : Map.Map<Types.UserId, Types.User>,
    userId : Types.UserId,
  ) : { #ok; #err : Text } {
    switch (users.get(userId)) {
      case null { #err("User not found: " # userId) };
      case (?_) {
        users.remove(userId);
        #ok;
      };
    };
  };

  public func suspendUser(
    users  : Map.Map<Types.UserId, Types.User>,
    userId : Types.UserId,
  ) : { #ok : Types.User; #err : Text } {
    switch (users.get(userId)) {
      case null { #err("User not found: " # userId) };
      case (?u) {
        let updated = { u with status = #Suspended };
        users.add(userId, updated);
        #ok updated;
      };
    };
  };

  public func lockUser(
    users  : Map.Map<Types.UserId, Types.User>,
    userId : Types.UserId,
  ) : { #ok : Types.User; #err : Text } {
    switch (users.get(userId)) {
      case null { #err("User not found: " # userId) };
      case (?u) {
        let updated = { u with status = #Locked };
        users.add(userId, updated);
        #ok updated;
      };
    };
  };

  public func unlockUser(
    users  : Map.Map<Types.UserId, Types.User>,
    userId : Types.UserId,
  ) : { #ok : Types.User; #err : Text } {
    switch (users.get(userId)) {
      case null { #err("User not found: " # userId) };
      case (?u) {
        let updated = { u with status = #Active };
        users.add(userId, updated);
        #ok updated;
      };
    };
  };

  // ─── Email helpers ──────────────────────────────────────────────────

  public func sendEmail(
    emails  : Map.Map<Types.EmailId, Types.Email>,
    users   : Map.Map<Types.UserId, Types.User>,
    counter : { var nextEmail : Nat },
    email   : Types.Email,
  ) : { #ok : Types.Email; #err : Text } {
    let id = "email-" # debug_show(counter.nextEmail);
    counter.nextEmail += 1;
    let threadId = if (email.threadId == "") {
      "thread-" # id;
    } else {
      email.threadId;
    };
    let now = Time.now();
    let stored : Types.Email = {
      email with
      id       = id;
      threadId = threadId;
      folderId = "sent";
      sentAt   = ?now;
      createdAt = now;
    };
    emails.add(id, stored);
    for (toEmail in stored.toEmails.values()) {
      let recipientExists = users.values().any(func(u : Types.User) : Bool { u.email == toEmail });
      if (recipientExists) {
        let recipientId = "email-" # debug_show(counter.nextEmail);
        counter.nextEmail += 1;
        let recipientCopy : Types.Email = {
          stored with
          id       = recipientId;
          folderId = "inbox";
          isRead   = false;
        };
        emails.add(recipientId, recipientCopy);
      };
    };
    #ok stored;
  };

  public func updateEmail(
    emails : Map.Map<Types.EmailId, Types.Email>,
    email  : Types.Email,
  ) : { #ok : Types.Email; #err : Text } {
    switch (emails.get(email.id)) {
      case null { #err("Email not found: " # email.id) };
      case (?_) {
        emails.add(email.id, email);
        #ok email;
      };
    };
  };

  public func deleteEmail(
    emails  : Map.Map<Types.EmailId, Types.Email>,
    emailId : Types.EmailId,
  ) : { #ok; #err : Text } {
    switch (emails.get(emailId)) {
      case null { #err("Email not found: " # emailId) };
      case (?e) {
        if (e.folderId == "trash") {
          emails.remove(emailId);
        } else {
          let trashed = { e with folderId = "trash" };
          emails.add(emailId, trashed);
        };
        #ok;
      };
    };
  };

  // ─── Label helpers ──────────────────────────────────────────────────

  public func createLabel(
    labels  : Map.Map<Types.LabelId, Types.Label>,
    counter : { var nextLabel : Nat },
    lbl     : Types.Label,
  ) : { #ok : Types.Label; #err : Text } {
    let id = "label-" # debug_show(counter.nextLabel);
    counter.nextLabel += 1;
    let stored = { lbl with id = id };
    labels.add(id, stored);
    #ok stored;
  };

  // ─── Group helpers ──────────────────────────────────────────────────

  public func createGroup(
    groups  : Map.Map<Types.GroupId, Types.Group>,
    counter : { var nextGroup : Nat },
    group   : Types.Group,
  ) : { #ok : Types.Group; #err : Text } {
    let id = "group-" # debug_show(counter.nextGroup);
    counter.nextGroup += 1;
    let stored = { group with id = id; createdAt = Time.now() };
    groups.add(id, stored);
    #ok stored;
  };

  public func updateGroup(
    groups : Map.Map<Types.GroupId, Types.Group>,
    group  : Types.Group,
  ) : { #ok : Types.Group; #err : Text } {
    switch (groups.get(group.id)) {
      case null { #err("Group not found: " # group.id) };
      case (?_) {
        groups.add(group.id, group);
        #ok group;
      };
    };
  };

  // ─── Domain helpers ─────────────────────────────────────────────────

  public func createDomain(
    domains : Map.Map<Types.DomainId, Types.Domain>,
    counter : { var nextDomain : Nat },
    domain  : Types.Domain,
  ) : { #ok : Types.Domain; #err : Text } {
    let id = "domain-" # debug_show(counter.nextDomain);
    counter.nextDomain += 1;
    let stored = { domain with id = id; createdAt = Time.now() };
    domains.add(id, stored);
    #ok stored;
  };

  public func updateDomain(
    domains : Map.Map<Types.DomainId, Types.Domain>,
    domain  : Types.Domain,
  ) : { #ok : Types.Domain; #err : Text } {
    switch (domains.get(domain.id)) {
      case null { #err("Domain not found: " # domain.id) };
      case (?_) {
        domains.add(domain.id, domain);
        #ok domain;
      };
    };
  };

  // ─── Filter rule helpers ─────────────────────────────────────────────

  public func createFilterRule(
    rules   : Map.Map<Types.FilterRuleId, Types.FilterRule>,
    counter : { var nextFilter : Nat },
    rule    : Types.FilterRule,
  ) : { #ok : Types.FilterRule; #err : Text } {
    let id = "rule-" # debug_show(counter.nextFilter);
    counter.nextFilter += 1;
    let stored = { rule with id = id };
    rules.add(id, stored);
    #ok stored;
  };

  // ─── Notification helpers ────────────────────────────────────────────

  public func markNotificationRead(
    notifs  : Map.Map<Types.NotifId, Types.Notification>,
    notifId : Types.NotifId,
  ) : { #ok; #err : Text } {
    switch (notifs.get(notifId)) {
      case null { #err("Notification not found: " # notifId) };
      case (?n) {
        notifs.add(notifId, { n with isRead = true });
        #ok;
      };
    };
  };

  // ─── Password reset helpers ──────────────────────────────────────────

  public func resolvePasswordResetRequest(
    requests  : Map.Map<Types.ResetReqId, Types.PasswordResetRequest>,
    requestId : Types.ResetReqId,
    status    : Types.PasswordResetStatus,
  ) : { #ok : Types.PasswordResetRequest; #err : Text } {
    switch (requests.get(requestId)) {
      case null { #err("Reset request not found: " # requestId) };
      case (?r) {
        let updated = { r with status = status; resolvedAt = ?Time.now() };
        requests.add(requestId, updated);
        #ok updated;
      };
    };
  };

  // --- User search helpers ---

  public type UserSuggestion = {
    email       : Text;
    displayName : Text;
    userId      : Types.UserId;
  };

  public func searchUsers(
    usersMap  : Map.Map<Types.UserId, Types.User>,
    queryText : Text,
  ) : [UserSuggestion] {
    let q = queryText.toLower();
    usersMap.values()
      .filter(func(u : Types.User) : Bool {
        u.status == #Active and (
          u.email.toLower().contains(#text q) or
          u.displayName.toLower().contains(#text q)
        )
      })
      .map<Types.User, UserSuggestion>(func(u) {
        { email = u.email; displayName = u.displayName; userId = u.id }
      })
      .toArray();
  };

  // --- Stats helpers ---

  public func computeAdminStats(
    users       : Map.Map<Types.UserId, Types.User>,
    emails      : Map.Map<Types.EmailId, Types.Email>,
    spamReports : Map.Map<Types.SpamId, Types.SpamReport>,
    groups      : Map.Map<Types.GroupId, Types.Group>,
    domains     : Map.Map<Types.DomainId, Types.Domain>,
  ) : Types.AdminStats {
    var active    = 0;
    var suspended = 0;
    var locked    = 0;
    for ((_, u) in users.entries()) {
      switch (u.status) {
        case (#Active)    { active    += 1 };
        case (#Suspended) { suspended += 1 };
        case (#Locked)    { locked    += 1 };
      };
    };
    {
      totalUsers      = users.size();
      activeUsers     = active;
      suspendedUsers  = suspended;
      lockedUsers     = locked;
      totalEmails     = emails.size();
      emailsSentToday = 0;
      spamReports     = spamReports.size();
      totalGroups     = groups.size();
      totalDomains    = domains.size();
    };
  };
};
