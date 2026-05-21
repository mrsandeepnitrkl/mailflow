import { c as createLucideIcon, u as useAuth, a5 as Users, S as Shield, j as jsxRuntimeExports, x as TriangleAlert, w as Clock } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-Capmyccs.js";
import { a as useAdminStats } from "./use-admin-store-CO36YJCP.js";
import { M as Mail } from "./mail-Dcqk9aSc.js";
import { T as TrendingUp } from "./trending-up-tS6dqIna.js";
import { C as CircleCheckBig } from "./circle-check-big-B6N3dDSX.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
];
const Activity = createLucideIcon("activity", __iconNode);
const recentActivity = [
  {
    user: "alice@mailflow.com",
    action: "Password reset requested",
    time: "2 min ago",
    type: "warning"
  },
  {
    user: "bob@mailflow.com",
    action: "New device login",
    time: "15 min ago",
    type: "info"
  },
  {
    user: "carol@mailflow.com",
    action: "Account locked (5 failed attempts)",
    time: "1 hr ago",
    type: "error"
  },
  {
    user: "dan@mailflow.com",
    action: "Storage quota exceeded",
    time: "2 hr ago",
    type: "warning"
  },
  {
    user: "eve@mailflow.com",
    action: "Account created",
    time: "3 hr ago",
    type: "success"
  }
];
function AdminDashboardPage() {
  const { currentUser } = useAuth();
  const { data: stats } = useAdminStats();
  const statCards = [
    {
      label: "Total Users",
      value: stats ? String(stats.totalUsers) : "—",
      sub: `${stats ? String(stats.lockedUsers) : "0"} locked`,
      icon: Users,
      color: "text-primary"
    },
    {
      label: "Emails Today",
      value: stats ? String(stats.emailsSentToday) : "—",
      sub: `${stats ? String(stats.totalEmails) : "0"} total`,
      icon: Mail,
      color: "text-green-600"
    },
    {
      label: "Active Sessions",
      value: stats ? String(stats.activeUsers) : "—",
      sub: `${stats ? String(stats.suspendedUsers) : "0"} suspended`,
      icon: Activity,
      color: "text-blue-600"
    },
    {
      label: "Spam Reports",
      value: stats ? String(stats.spamReports) : "—",
      sub: `${stats ? String(stats.totalGroups) : "0"} groups`,
      icon: Shield,
      color: "text-destructive"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "admin_dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Admin Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
            "Welcome back, ",
            (currentUser == null ? void 0 : currentUser.displayName) ?? "Admin",
            ". Here's your system overview."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: statCards.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: stat.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground mt-1", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: stat.sub })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `p-3 rounded-xl bg-muted/60 ${stat.color}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { size: 20 }) })
        ] }) }) }, stat.label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 16, className: "text-primary" }),
              " Email Volume (7 days)"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-1 h-32", children: [65, 82, 71, 90, 78, 95, 88].map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-1 bg-primary/20 rounded-t-sm relative group hover:bg-primary/40 transition-colors",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "bg-primary rounded-t-sm w-full",
                      style: { height: `${h}%` }
                    }
                  )
                },
                `bar-${i}`
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-between text-xs text-muted-foreground mt-2", children: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: d }, d)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 16, className: "text-destructive" }),
              " Recent Activity"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-3", children: recentActivity.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-3 text-sm",
                "data-ocid": `admin_dashboard.activity.item.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `mt-0.5 flex-shrink-0 ${item.type === "error" ? "text-destructive" : item.type === "warning" ? "text-yellow-600" : item.type === "success" ? "text-green-600" : "text-primary"}`,
                      children: item.type === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 14 }) : item.type === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: item.user }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: item.action })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: item.time })
                ]
              },
              `activity-${i}`
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "System Health" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
            { label: "Mail Server", status: "Operational", ok: true },
            { label: "Database", status: "Operational", ok: true },
            { label: "Storage", status: "78% used", ok: true },
            { label: "SMTP Relay", status: "Degraded", ok: false }
          ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: s.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: s.ok ? "default" : "destructive",
                className: "w-fit text-xs",
                children: s.status
              }
            )
          ] }, s.label)) }) })
        ] })
      ]
    }
  );
}
export {
  AdminDashboardPage as default
};
