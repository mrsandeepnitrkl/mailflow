import { r as reactExports, j as jsxRuntimeExports, a6 as Search, H as Input } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Capmyccs.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DZO9bFhS.js";
import "./index-IXOTxK3N.js";
import "./index-Dqprj0Is.js";
import "./index-Db0_-YJ2.js";
import "./index-gWr8Xr3K.js";
import "./index-B6ajnR4z.js";
import "./check-DofRAny8.js";
import "./chevron-up-jqdQsAij.js";
const MOCK_LOGS = [
  {
    id: "1",
    user: "admin@company.org",
    action: "user_deleted",
    detail: "Deleted account dan@company.org",
    ip: "192.168.1.10",
    time: "2026-05-18 14:32:01",
    severity: "critical"
  },
  {
    id: "2",
    user: "alice@company.org",
    action: "login",
    detail: "Login from new device (Chrome/macOS)",
    ip: "203.0.113.5",
    time: "2026-05-18 14:15:44",
    severity: "warning"
  },
  {
    id: "3",
    user: "bob@company.org",
    action: "email_sent",
    detail: "Sent to all-staff@company.org",
    ip: "10.0.0.42",
    time: "2026-05-18 13:58:12",
    severity: "info"
  },
  {
    id: "4",
    user: "admin@company.org",
    action: "settings_changed",
    detail: "Changed default theme to Dark",
    ip: "192.168.1.10",
    time: "2026-05-18 12:30:00",
    severity: "info"
  },
  {
    id: "5",
    user: "carol@company.org",
    action: "password_reset",
    detail: "Password changed via admin reset",
    ip: "10.0.0.5",
    time: "2026-05-18 11:20:33",
    severity: "warning"
  },
  {
    id: "6",
    user: "admin@company.org",
    action: "user_created",
    detail: "Created account frank@company.org",
    ip: "192.168.1.10",
    time: "2026-05-18 10:05:11",
    severity: "info"
  }
];
const severityBadge = (s) => {
  if (s === "critical")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs", children: "Critical" });
  if (s === "warning")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30 text-xs", children: "Warning" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: "Info" });
};
function AdminAuditLogsPage() {
  const [search, setSearch] = reactExports.useState("");
  const [filter, setFilter] = reactExports.useState("all");
  const logs = MOCK_LOGS.filter((l) => {
    const matchSearch = l.user.includes(search) || l.detail.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || l.severity === filter;
    return matchSearch && matchFilter;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "admin_audit.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Audit Logs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Complete activity trail for all admin and user actions" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Search,
              {
                size: 16,
                className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                "data-ocid": "admin_audit.search_input",
                placeholder: "Search logs…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filter, onValueChange: setFilter, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin_audit.filter_select", className: "w-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Filter" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Events" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "info", children: "Info" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "warning", children: "Warning" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "critical", children: "Critical" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "User" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell", children: "Action" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Detail" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell", children: "IP" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Severity" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-muted-foreground hidden md:table-cell", children: "Time" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: logs.map((log, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/50 hover:bg-muted/20 transition-colors",
                  "data-ocid": `admin_audit.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-foreground", children: log.user }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: log.action.replace(/_/g, " ") }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground max-w-xs truncate", children: log.detail }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell", children: log.ip }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: severityBadge(log.severity) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right text-xs text-muted-foreground hidden md:table-cell", children: log.time })
                  ]
                },
                log.id
              )) })
            ] }),
            logs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-center py-12 text-muted-foreground",
                "data-ocid": "admin_audit.empty_state",
                children: "No logs found."
              }
            )
          ] }) })
        ] })
      ]
    }
  );
}
export {
  AdminAuditLogsPage as default
};
