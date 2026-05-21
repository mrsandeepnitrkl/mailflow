import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import {
  useMarkNotificationRead,
  useNotifications,
} from "@/hooks/use-notifications";
import { unwrapResult } from "@/lib/backend";
import { NotificationType } from "@/types";
import type { Notification } from "@/types";

import { Bell, BellOff, CheckCheck, LogIn, Mail, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const NOTIF_CONFIG = [
  {
    type: NotificationType.NewEmail,
    label: "New email notifications",
    description: "Get notified when you receive new emails",
    icon: Mail,
  },
  {
    type: NotificationType.SecurityAlert,
    label: "Security alerts",
    description: "Login from new device or suspicious activity",
    icon: Shield,
  },
  {
    type: NotificationType.AdminAlert,
    label: "Admin alerts",
    description: "System announcements and admin messages",
    icon: Bell,
  },
];

function timeAgo(ts: bigint) {
  const diff = Date.now() - Number(ts) / 1_000_000;
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

const ICON_MAP: Record<NotificationType, React.ElementType> = {
  [NotificationType.NewEmail]: Mail,
  [NotificationType.SecurityAlert]: Shield,
  [NotificationType.AdminAlert]: Bell,
};

export default function NotificationsPage() {
  const { currentUser } = useAuth();
  const { data: notifs = [] } = useNotifications(currentUser?.id ?? "");
  const markRead = useMarkNotificationRead();

  const [prefs, setPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(Object.values(NotificationType).map((t) => [t, true])),
  );
  const [pushPermission, setPushPermission] =
    useState<NotificationPermission | null>(
      typeof Notification !== "undefined" ? Notification.permission : null,
    );

  async function requestPush() {
    if (typeof Notification === "undefined") {
      toast.error("Your browser doesn't support notifications");
      return;
    }
    const perm = await Notification.requestPermission();
    setPushPermission(perm);
    if (perm === "granted") toast.success("Desktop notifications enabled!");
    else toast.info("Notification permission denied");
  }

  async function markAllRead() {
    const unread = notifs.filter((n) => !n.isRead);
    if (!unread.length) {
      toast.info("No unread notifications");
      return;
    }
    try {
      await Promise.all(unread.map((n) => markRead.mutateAsync(n.id)));
      toast.success("All marked as read");
    } catch {
      toast.error("Failed to mark all as read");
    }
  }

  const unreadCount = notifs.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Notifications
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Control how and when you're notified
        </p>
      </div>

      {/* Push permission */}
      <div className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {pushPermission === "granted" ? (
            <div className="w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center">
              <Bell size={16} className="text-green-600" />
            </div>
          ) : (
            <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
              <BellOff size={16} className="text-muted-foreground" />
            </div>
          )}
          <div>
            <p className="font-medium text-sm text-foreground">
              {pushPermission === "granted"
                ? "Desktop notifications are enabled"
                : "Enable desktop notifications"}
            </p>
            <p className="text-xs text-muted-foreground">
              Get notified even when the app is in background
            </p>
          </div>
        </div>
        {pushPermission !== "granted" && (
          <Button
            variant="outline"
            size="sm"
            onClick={requestPush}
            data-ocid="notifications.enable_push_button"
          >
            Enable
          </Button>
        )}
        {pushPermission === "granted" && (
          <Badge
            variant="secondary"
            className="text-green-600 bg-green-500/10 border-0"
          >
            Active
          </Badge>
        )}
      </div>

      {/* Notification type toggles */}
      <div className="space-y-3">
        <h2 className="font-semibold text-foreground">Notification types</h2>
        {NOTIF_CONFIG.map(({ type, label, description, icon: Icon }) => (
          <div
            key={type}
            className="flex items-center justify-between rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
                <Icon size={16} className="text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </div>
            <Switch
              checked={prefs[type] ?? true}
              onCheckedChange={(v) => setPrefs((p) => ({ ...p, [type]: v }))}
              data-ocid={`notifications.toggle.${type.toLowerCase()}`}
            />
          </div>
        ))}
      </div>

      <Separator />

      {/* Recent notifications */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-foreground">
            Recent notifications
            {unreadCount > 0 && (
              <Badge className="ml-2 text-xs">{unreadCount} unread</Badge>
            )}
          </h2>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={markAllRead}
              data-ocid="notifications.mark_all_read_button"
            >
              <CheckCheck size={14} className="mr-1.5" /> Mark all read
            </Button>
          )}
        </div>

        <ScrollArea className="h-72 rounded-xl border border-border">
          {notifs.length === 0 ? (
            <div
              data-ocid="notifications.empty_state"
              className="flex flex-col items-center justify-center h-32 text-center gap-2"
            >
              <BellOff size={24} className="text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No notifications yet
              </p>
            </div>
          ) : (
            <div className="p-2 space-y-1">
              {notifs.map((n, idx) => {
                const Icon = ICON_MAP[n.notifType] ?? Bell;
                return (
                  <div
                    key={n.id}
                    data-ocid={`notifications.item.${idx + 1}`}
                    className={`flex gap-3 p-3 rounded-lg transition-colors cursor-pointer hover:bg-muted ${
                      !n.isRead ? "bg-primary/5" : ""
                    }`}
                    tabIndex={0}
                    onKeyDown={(e) =>
                      e.key === "Enter" && !n.isRead && markRead.mutate(n.id)
                    }
                    onClick={() => !n.isRead && markRead.mutate(n.id)}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        !n.isRead ? "bg-primary/15" : "bg-muted"
                      }`}
                    >
                      <Icon
                        size={14}
                        className={
                          !n.isRead ? "text-primary" : "text-muted-foreground"
                        }
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium truncate ${
                          !n.isRead
                            ? "text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {n.title}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {n.message}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {timeAgo(n.createdAt)}
                      </p>
                    </div>
                    {!n.isRead && (
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
