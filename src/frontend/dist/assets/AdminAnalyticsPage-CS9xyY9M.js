import { c as createLucideIcon, j as jsxRuntimeExports, a5 as Users } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-Capmyccs.js";
import { M as Mail } from "./mail-Dcqk9aSc.js";
import { T as TrendingUp } from "./trending-up-tS6dqIna.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
];
const Server = createLucideIcon("server", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
const metricCards = [
  {
    label: "Total Users",
    value: "1,247",
    delta: "+48 this month",
    icon: Users,
    positive: true
  },
  {
    label: "Emails Sent Today",
    value: "8,432",
    delta: "+12% vs yesterday",
    icon: Mail,
    positive: true
  },
  {
    label: "Spam Caught",
    value: "234",
    delta: "-5% vs last week",
    icon: ShieldAlert,
    positive: false
  },
  {
    label: "Failed Logins",
    value: "17",
    delta: "+3 today",
    icon: ShieldAlert,
    positive: false
  },
  {
    label: "Active Sessions",
    value: "342",
    delta: "right now",
    icon: Server,
    positive: true
  },
  {
    label: "Delivery Rate",
    value: "99.2%",
    delta: "last 7 days",
    icon: TrendingUp,
    positive: true
  }
];
const weeklyData = [
  { day: "Mon", sent: 1200, received: 2300, spam: 45 },
  { day: "Tue", sent: 1450, received: 2100, spam: 38 },
  { day: "Wed", sent: 1100, received: 1900, spam: 52 },
  { day: "Thu", sent: 1600, received: 2800, spam: 61 },
  { day: "Fri", sent: 1380, received: 2400, spam: 33 },
  { day: "Sat", sent: 620, received: 980, spam: 18 },
  { day: "Sun", sent: 480, received: 760, spam: 12 }
];
const maxReceived = Math.max(...weeklyData.map((d) => d.received));
function AdminAnalyticsPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "admin_analytics.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Analytics" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Platform-wide statistics and insights" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: metricCards.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: m.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground mt-1", children: m.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `text-xs mt-1 ${m.positive ? "text-green-600" : "text-destructive"}`,
                children: m.delta
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-muted/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(m.icon, { size: 18, className: "text-primary" }) })
        ] }) }) }, m.label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "Weekly Email Activity" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-3 text-muted-foreground font-medium", children: "Day" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-3 text-muted-foreground font-medium", children: "Sent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-3 text-muted-foreground font-medium", children: "Received" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-3 text-muted-foreground font-medium", children: "Spam" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-3 text-muted-foreground font-medium hidden md:table-cell", children: "Volume" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: weeklyData.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border/50",
                "data-ocid": `admin_analytics.row.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 font-medium", children: row.day }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 text-right text-muted-foreground", children: row.sent.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 text-right text-muted-foreground", children: row.received.toLocaleString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: row.spam }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 text-right hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-end gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-1.5 rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full rounded-full bg-primary",
                      style: {
                        width: `${row.received / maxReceived * 100}%`
                      }
                    }
                  ) }) }) })
                ]
              },
              row.day
            )) })
          ] }) }) })
        ] })
      ]
    }
  );
}
export {
  AdminAnalyticsPage as default
};
