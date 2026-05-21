import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminStats } from "@/hooks/use-admin-store";
import {
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";

const recentActivity = [
  {
    user: "alice@mailflow.com",
    action: "Password reset requested",
    time: "2 min ago",
    type: "warning",
  },
  {
    user: "bob@mailflow.com",
    action: "New device login",
    time: "15 min ago",
    type: "info",
  },
  {
    user: "carol@mailflow.com",
    action: "Account locked (5 failed attempts)",
    time: "1 hr ago",
    type: "error",
  },
  {
    user: "dan@mailflow.com",
    action: "Storage quota exceeded",
    time: "2 hr ago",
    type: "warning",
  },
  {
    user: "eve@mailflow.com",
    action: "Account created",
    time: "3 hr ago",
    type: "success",
  },
];

export default function AdminDashboardPage() {
  const { currentUser } = useAuth();
  const { data: stats } = useAdminStats();

  const statCards = [
    {
      label: "Total Users",
      value: stats ? String(stats.totalUsers) : "—",
      sub: `${stats ? String(stats.lockedUsers) : "0"} locked`,
      icon: Users,
      color: "text-primary",
    },
    {
      label: "Emails Today",
      value: stats ? String(stats.emailsSentToday) : "—",
      sub: `${stats ? String(stats.totalEmails) : "0"} total`,
      icon: Mail,
      color: "text-green-600",
    },
    {
      label: "Active Sessions",
      value: stats ? String(stats.activeUsers) : "—",
      sub: `${stats ? String(stats.suspendedUsers) : "0"} suspended`,
      icon: Activity,
      color: "text-blue-600",
    },
    {
      label: "Spam Reports",
      value: stats ? String(stats.spamReports) : "—",
      sub: `${stats ? String(stats.totalGroups) : "0"} groups`,
      icon: Shield,
      color: "text-destructive",
    },
  ];

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="admin_dashboard.page"
    >
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Welcome back, {currentUser?.displayName ?? "Admin"}. Here's your
          system overview.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="border-border">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <p className="font-display font-bold text-2xl text-foreground mt-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.sub}
                  </p>
                </div>
                <div className={`p-3 rounded-xl bg-muted/60 ${stat.color}`}>
                  <stat.icon size={20} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <TrendingUp size={16} className="text-primary" /> Email Volume (7
              days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-1 h-32">
              {[65, 82, 71, 90, 78, 95, 88].map((h, i) => (
                <div
                  key={`bar-${i}`}
                  className="flex-1 bg-primary/20 rounded-t-sm relative group hover:bg-primary/40 transition-colors"
                >
                  <div
                    className="bg-primary rounded-t-sm w-full"
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <AlertTriangle size={16} className="text-destructive" /> Recent
              Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map((item, i) => (
              <div
                key={`activity-${i}`}
                className="flex items-start gap-3 text-sm"
                data-ocid={`admin_dashboard.activity.item.${i + 1}`}
              >
                <div
                  className={`mt-0.5 flex-shrink-0 ${
                    item.type === "error"
                      ? "text-destructive"
                      : item.type === "warning"
                        ? "text-yellow-600"
                        : item.type === "success"
                          ? "text-green-600"
                          : "text-primary"
                  }`}
                >
                  {item.type === "success" ? (
                    <CheckCircle size={14} />
                  ) : item.type === "error" ? (
                    <AlertTriangle size={14} />
                  ) : (
                    <Clock size={14} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {item.user}
                  </p>
                  <p className="text-muted-foreground text-xs">{item.action}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">
                  {item.time}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">
            System Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Mail Server", status: "Operational", ok: true },
              { label: "Database", status: "Operational", ok: true },
              { label: "Storage", status: "78% used", ok: true },
              { label: "SMTP Relay", status: "Degraded", ok: false },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground">{s.label}</span>
                <Badge
                  variant={s.ok ? "default" : "destructive"}
                  className="w-fit text-xs"
                >
                  {s.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
