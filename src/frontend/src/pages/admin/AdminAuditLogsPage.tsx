import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { useState } from "react";

type LogSeverity = "info" | "warning" | "critical";
type LogAction =
  | "login"
  | "logout"
  | "email_sent"
  | "user_created"
  | "user_deleted"
  | "password_reset"
  | "settings_changed";

interface AuditLog {
  id: string;
  user: string;
  action: LogAction;
  detail: string;
  ip: string;
  time: string;
  severity: LogSeverity;
}

const MOCK_LOGS: AuditLog[] = [
  {
    id: "1",
    user: "admin@company.org",
    action: "user_deleted",
    detail: "Deleted account dan@company.org",
    ip: "192.168.1.10",
    time: "2026-05-18 14:32:01",
    severity: "critical",
  },
  {
    id: "2",
    user: "alice@company.org",
    action: "login",
    detail: "Login from new device (Chrome/macOS)",
    ip: "203.0.113.5",
    time: "2026-05-18 14:15:44",
    severity: "warning",
  },
  {
    id: "3",
    user: "bob@company.org",
    action: "email_sent",
    detail: "Sent to all-staff@company.org",
    ip: "10.0.0.42",
    time: "2026-05-18 13:58:12",
    severity: "info",
  },
  {
    id: "4",
    user: "admin@company.org",
    action: "settings_changed",
    detail: "Changed default theme to Dark",
    ip: "192.168.1.10",
    time: "2026-05-18 12:30:00",
    severity: "info",
  },
  {
    id: "5",
    user: "carol@company.org",
    action: "password_reset",
    detail: "Password changed via admin reset",
    ip: "10.0.0.5",
    time: "2026-05-18 11:20:33",
    severity: "warning",
  },
  {
    id: "6",
    user: "admin@company.org",
    action: "user_created",
    detail: "Created account frank@company.org",
    ip: "192.168.1.10",
    time: "2026-05-18 10:05:11",
    severity: "info",
  },
];

const severityBadge = (s: LogSeverity) => {
  if (s === "critical")
    return (
      <Badge variant="destructive" className="text-xs">
        Critical
      </Badge>
    );
  if (s === "warning")
    return (
      <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/30 text-xs">
        Warning
      </Badge>
    );
  return (
    <Badge variant="secondary" className="text-xs">
      Info
    </Badge>
  );
};

export default function AdminAuditLogsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("all");

  const logs = MOCK_LOGS.filter((l) => {
    const matchSearch =
      l.user.includes(search) ||
      l.detail.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || l.severity === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="admin_audit.page"
    >
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Audit Logs
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Complete activity trail for all admin and user actions
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            data-ocid="admin_audit.search_input"
            placeholder="Search logs…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger data-ocid="admin_audit.filter_select" className="w-40">
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader className="pb-0" />
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    User
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    Action
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Detail
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">
                    IP
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Severity
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, i) => (
                  <tr
                    key={log.id}
                    className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                    data-ocid={`admin_audit.item.${i + 1}`}
                  >
                    <td className="px-4 py-3 font-mono text-xs text-foreground">
                      {log.user}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                      {log.action.replace(/_/g, " ")}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground max-w-xs truncate">
                      {log.detail}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell">
                      {log.ip}
                    </td>
                    <td className="px-4 py-3">{severityBadge(log.severity)}</td>
                    <td className="px-4 py-3 text-right text-xs text-muted-foreground hidden md:table-cell">
                      {log.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {logs.length === 0 && (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="admin_audit.empty_state"
              >
                No logs found.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
