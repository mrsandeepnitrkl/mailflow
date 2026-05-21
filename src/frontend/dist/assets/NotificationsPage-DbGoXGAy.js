import { c as createLucideIcon, u as useAuth, a1 as useNotifications, a2 as useMarkNotificationRead, r as reactExports, a3 as NotificationType, j as jsxRuntimeExports, L as Bell, B as Button, S as Shield, R as ue } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { S as ScrollArea } from "./scroll-area-BRa3dlwQ.js";
import { S as Separator } from "./separator-DCN4XlBi.js";
import { S as Switch } from "./switch-CFH2XAKt.js";
import { M as Mail } from "./mail-Dcqk9aSc.js";
import "./index-gWr8Xr3K.js";
import "./index-IXOTxK3N.js";
import "./index-6o4rt6Wd.js";
import "./index-B6ajnR4z.js";
import "./index-Db0_-YJ2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",
      key: "178tsu"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05", key: "1hqiys" }]
];
const BellOff = createLucideIcon("bell-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode);
const NOTIF_CONFIG = [
  {
    type: NotificationType.NewEmail,
    label: "New email notifications",
    description: "Get notified when you receive new emails",
    icon: Mail
  },
  {
    type: NotificationType.SecurityAlert,
    label: "Security alerts",
    description: "Login from new device or suspicious activity",
    icon: Shield
  },
  {
    type: NotificationType.AdminAlert,
    label: "Admin alerts",
    description: "System announcements and admin messages",
    icon: Bell
  }
];
function timeAgo(ts) {
  const diff = Date.now() - Number(ts) / 1e6;
  const m = Math.floor(diff / 6e4);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}
const ICON_MAP = {
  [NotificationType.NewEmail]: Mail,
  [NotificationType.SecurityAlert]: Shield,
  [NotificationType.AdminAlert]: Bell
};
function NotificationsPage() {
  const { currentUser } = useAuth();
  const { data: notifs = [] } = useNotifications((currentUser == null ? void 0 : currentUser.id) ?? "");
  const markRead = useMarkNotificationRead();
  const [prefs, setPrefs] = reactExports.useState(
    Object.fromEntries(Object.values(NotificationType).map((t) => [t, true]))
  );
  const [pushPermission, setPushPermission] = reactExports.useState(
    typeof Notification !== "undefined" ? Notification.permission : null
  );
  async function requestPush() {
    if (typeof Notification === "undefined") {
      ue.error("Your browser doesn't support notifications");
      return;
    }
    const perm = await Notification.requestPermission();
    setPushPermission(perm);
    if (perm === "granted") ue.success("Desktop notifications enabled!");
    else ue.info("Notification permission denied");
  }
  async function markAllRead() {
    const unread = notifs.filter((n) => !n.isRead);
    if (!unread.length) {
      ue.info("No unread notifications");
      return;
    }
    try {
      await Promise.all(unread.map((n) => markRead.mutateAsync(n.id)));
      ue.success("All marked as read");
    } catch {
      ue.error("Failed to mark all as read");
    }
  }
  const unreadCount = notifs.filter((n) => !n.isRead).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto p-6 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Notifications" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Control how and when you're notified" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        pushPermission === "granted" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { size: 16, className: "text-green-600" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BellOff, { size: 16, className: "text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground", children: pushPermission === "granted" ? "Desktop notifications are enabled" : "Enable desktop notifications" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Get notified even when the app is in background" })
        ] })
      ] }),
      pushPermission !== "granted" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: requestPush,
          "data-ocid": "notifications.enable_push_button",
          children: "Enable"
        }
      ),
      pushPermission === "granted" && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "secondary",
          className: "text-green-600 bg-green-500/10 border-0",
          children: "Active"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Notification types" }),
      NOTIF_CONFIG.map(({ type, label, description, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between rounded-xl border border-border bg-card p-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: description })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: prefs[type] ?? true,
                onCheckedChange: (v) => setPrefs((p) => ({ ...p, [type]: v })),
                "data-ocid": `notifications.toggle.${type.toLowerCase()}`
              }
            )
          ]
        },
        type
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground", children: [
          "Recent notifications",
          unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "ml-2 text-xs", children: [
            unreadCount,
            " unread"
          ] })
        ] }),
        unreadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: markAllRead,
            "data-ocid": "notifications.mark_all_read_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { size: 14, className: "mr-1.5" }),
              " Mark all read"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "h-72 rounded-xl border border-border", children: notifs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "notifications.empty_state",
          className: "flex flex-col items-center justify-center h-32 text-center gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BellOff, { size: 24, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No notifications yet" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 space-y-1", children: notifs.map((n, idx) => {
        const Icon = ICON_MAP[n.notifType] ?? Bell;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `notifications.item.${idx + 1}`,
            className: `flex gap-3 p-3 rounded-lg transition-colors cursor-pointer hover:bg-muted ${!n.isRead ? "bg-primary/5" : ""}`,
            tabIndex: 0,
            onKeyDown: (e) => e.key === "Enter" && !n.isRead && markRead.mutate(n.id),
            onClick: () => !n.isRead && markRead.mutate(n.id),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${!n.isRead ? "bg-primary/15" : "bg-muted"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Icon,
                    {
                      size: 14,
                      className: !n.isRead ? "text-primary" : "text-muted-foreground"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-sm font-medium truncate ${!n.isRead ? "text-foreground" : "text-muted-foreground"}`,
                    children: n.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: n.message }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: timeAgo(n.createdAt) })
              ] }),
              !n.isRead && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-primary mt-2 shrink-0" })
            ]
          },
          n.id
        );
      }) }) })
    ] })
  ] });
}
export {
  NotificationsPage as default
};
