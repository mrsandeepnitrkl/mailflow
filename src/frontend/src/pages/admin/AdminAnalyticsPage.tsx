import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Server, ShieldAlert, TrendingUp, Users } from "lucide-react";

const metricCards = [
  {
    label: "Total Users",
    value: "1,247",
    delta: "+48 this month",
    icon: Users,
    positive: true,
  },
  {
    label: "Emails Sent Today",
    value: "8,432",
    delta: "+12% vs yesterday",
    icon: Mail,
    positive: true,
  },
  {
    label: "Spam Caught",
    value: "234",
    delta: "-5% vs last week",
    icon: ShieldAlert,
    positive: false,
  },
  {
    label: "Failed Logins",
    value: "17",
    delta: "+3 today",
    icon: ShieldAlert,
    positive: false,
  },
  {
    label: "Active Sessions",
    value: "342",
    delta: "right now",
    icon: Server,
    positive: true,
  },
  {
    label: "Delivery Rate",
    value: "99.2%",
    delta: "last 7 days",
    icon: TrendingUp,
    positive: true,
  },
];

const weeklyData = [
  { day: "Mon", sent: 1200, received: 2300, spam: 45 },
  { day: "Tue", sent: 1450, received: 2100, spam: 38 },
  { day: "Wed", sent: 1100, received: 1900, spam: 52 },
  { day: "Thu", sent: 1600, received: 2800, spam: 61 },
  { day: "Fri", sent: 1380, received: 2400, spam: 33 },
  { day: "Sat", sent: 620, received: 980, spam: 18 },
  { day: "Sun", sent: 480, received: 760, spam: 12 },
];

const maxReceived = Math.max(...weeklyData.map((d) => d.received));

export default function AdminAnalyticsPage() {
  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="admin_analytics.page"
    >
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Analytics
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Platform-wide statistics and insights
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricCards.map((m) => (
          <Card key={m.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {m.label}
                  </p>
                  <p className="font-display font-bold text-2xl text-foreground mt-1">
                    {m.value}
                  </p>
                  <p
                    className={`text-xs mt-1 ${m.positive ? "text-green-600" : "text-destructive"}`}
                  >
                    {m.delta}
                  </p>
                </div>
                <div className="p-2.5 rounded-xl bg-muted/60">
                  <m.icon size={18} className="text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Weekly Email Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left pb-3 text-muted-foreground font-medium">
                    Day
                  </th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">
                    Sent
                  </th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">
                    Received
                  </th>
                  <th className="text-right pb-3 text-muted-foreground font-medium">
                    Spam
                  </th>
                  <th className="text-right pb-3 text-muted-foreground font-medium hidden md:table-cell">
                    Volume
                  </th>
                </tr>
              </thead>
              <tbody>
                {weeklyData.map((row, i) => (
                  <tr
                    key={row.day}
                    className="border-b border-border/50"
                    data-ocid={`admin_analytics.row.${i + 1}`}
                  >
                    <td className="py-3 font-medium">{row.day}</td>
                    <td className="py-3 text-right text-muted-foreground">
                      {row.sent.toLocaleString()}
                    </td>
                    <td className="py-3 text-right text-muted-foreground">
                      {row.received.toLocaleString()}
                    </td>
                    <td className="py-3 text-right">
                      <Badge variant="secondary" className="text-xs">
                        {row.spam}
                      </Badge>
                    </td>
                    <td className="py-3 text-right hidden md:table-cell">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-24 h-1.5 rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{
                              width: `${(row.received / maxReceived) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
