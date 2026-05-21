import Map        "mo:core/Map";
import Time       "mo:core/Time";
import Int        "mo:core/Int";
import Types      "types/webmail-types";
import WebmailApi "mixins/webmail-types-api";
import Lib        "lib/webmail-types";

import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";


actor {

  // ─── Entity stores ────────────────────────────────────────────────
  let users         = Map.empty<Types.UserId,       Types.User>();
  let emails        = Map.empty<Types.EmailId,      Types.Email>();
  let labels        = Map.empty<Types.LabelId,      Types.Label>();
  let groups        = Map.empty<Types.GroupId,      Types.Group>();
  let domains       = Map.empty<Types.DomainId,     Types.Domain>();
  let filterRules   = Map.empty<Types.FilterRuleId, Types.FilterRule>();
  let loginLogs     = Map.empty<Types.LogId,        Types.LoginLog>();
  let resetRequests = Map.empty<Types.ResetReqId,   Types.PasswordResetRequest>();
  let notifications = Map.empty<Types.NotifId,      Types.Notification>();
  let auditLogs     = Map.empty<Types.AuditId,      Types.AuditLog>();
  let spamReports   = Map.empty<Types.SpamId,       Types.SpamReport>();

  // ─── Auth state ───────────────────────────────────────────────────
  // keyed by UserId ("user-N")
  let userSalts      = Map.empty<Text, Text>();
  // keyed by email
  let failedAttempts = Map.empty<Text, { var count : Nat; var lastAttempt : Int }>();
  // seed flag wrapped in record (mixin sees it by reference)
  let seedState      = { var adminSeeded = false };
  // ─── Platform authorization state ───────────────────────────────────────
  let accessControlState = AccessControl.initState();

  // ─── Shared counters (wrapped in record for mixin pass-by-reference) ────
  let counters = {
    var nextUser    = 0;
    var nextEmail   = 0;
    var nextLabel   = 0;
    var nextGroup   = 0;
    var nextDomain  = 0;
    var nextFilter  = 0;
    var nextLog     = 0;
    var nextReset   = 0;
    var nextNotif   = 0;
    var nextAudit   = 0;
    var nextSpam    = 0;
  };

  // ─── Admin-key OpenAI slot ────────────────────────────────────────
  let aiSettings = {
    var openaiApiKey : Text = "";
    var isEnabled    : Bool = false;
  };

  // ─── App-wide settings ───────────────────────────────────────────
  let appSettings = {
    var defaultTheme     : Text = "light";
    var allowThemeChange : Bool = true;
    var logoUrl          : Text = "";
    var brandName        : Text = "MailFlow";
    var primaryColor     : Text = "#1a73e8";
  };

  // ─── Guard: if adminSeeded but salt is missing, force re-seed to restore admin ───
  if (seedState.adminSeeded and userSalts.get("user-0") == null) {
    seedState.adminSeeded := false;
  };

  // ─── Seed default admin on first install ───────────────────────────
  if (not seedState.adminSeeded) {
    let adminId   = "user-0";
    counters.nextUser := 1;
    let now       = Time.now();
    let adminSalt = adminId # now.toText();
    let adminHash = Lib.hashPassword(adminSalt, "sandeep@123");
    let adminUser : Types.User = {
      id                 = adminId;
      principalId        = "";
      email              = "sandeep@webmail.in";
      displayName        = "Admin";
      role               = #Admin;
      status             = #Active;
      storageUsed        = 0;
      storageQuota       = 107_374_182_400; // 100 GB for admin
      theme              = "light";
      signature          = "";
      vacationEnabled    = false;
      vacationMessage    = "";
      createdAt          = now;
      lastLoginAt        = 0;
      passwordHash       = adminHash;
      mustChangePassword = false;
      sessionToken       = "";
    };
    users.add(adminId, adminUser);
    userSalts.add(adminId, adminSalt);
    seedState.adminSeeded := true;
  };

  // ─── Mixin composition ────────────────────────────────────────────
  include MixinAuthorization(accessControlState);

  include WebmailApi(
    users,
    emails,
    labels,
    groups,
    domains,
    filterRules,
    loginLogs,
    resetRequests,
    notifications,
    auditLogs,
    spamReports,
    counters,
    aiSettings,
    appSettings,
    userSalts,
    failedAttempts,
    seedState,
  );

};
