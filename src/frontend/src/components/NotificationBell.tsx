import { useAuth } from "@/contexts/AuthContext";
import {
  useMarkNotificationRead,
  useNotifications,
} from "@/hooks/use-notifications";
import { NotificationType } from "@/types";
import type { Notification } from "@/types";
import { Bell } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const TYPE_ICON: Record<NotificationType, string> = {
  [NotificationType.NewEmail]: "✉️",
  [NotificationType.SecurityAlert]: "🔐",
  [NotificationType.AdminAlert]: "⚠️",
};

function timeAgo(ts: bigint): string {
  const diff = Date.now() - Number(ts);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function NotificationBell() {
  const { currentUser } = useAuth();
  const userId = currentUser?.id ?? "";
  const { data: notifications = [] } = useNotifications(userId);
  const { mutate: markRead } = useMarkNotificationRead();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const unread = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <div ref={ref} className="relative" data-ocid="notification.popover">
      <button
        type="button"
        data-ocid="notification.toggle"
        onClick={() => setOpen((o) => !o)}
        className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-muted transition-colors duration-200"
        aria-label="Notifications"
      >
        <Bell size={20} className="text-foreground" />
        {unread > 0 && (
          <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-primary-foreground bg-primary rounded-full">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-80 bg-card border border-border rounded-2xl shadow-elevated overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h3 className="font-semibold text-sm text-foreground">
              Notifications
            </h3>
            {unread > 0 && (
              <button
                type="button"
                data-ocid="notification.mark_all_read"
                className="text-xs text-primary hover:underline"
                onClick={() =>
                  (() => {
                    for (const n of notifications.filter((n) => !n.isRead)) {
                      markRead(n.id);
                    }
                  })()
                }
              >
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div
                data-ocid="notification.empty_state"
                className="flex flex-col items-center gap-2 py-10 text-muted-foreground text-sm"
              >
                <Bell size={28} className="opacity-30" />
                <p>No notifications yet</p>
              </div>
            ) : (
              notifications
                .slice(0, 20)
                .map((n: Notification, i) => (
                  <NotificationItem
                    key={n.id}
                    notification={n}
                    index={i + 1}
                    onMarkRead={() => markRead(n.id)}
                  />
                ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function NotificationItem({
  notification: n,
  index,
  onMarkRead,
}: {
  notification: Notification;
  index: number;
  onMarkRead: () => void;
}) {
  return (
    <div
      data-ocid={`notification.item.${index}`}
      className={`flex gap-3 px-4 py-3 border-b border-border last:border-0 transition-colors duration-200 ${
        n.isRead ? "opacity-60" : "bg-primary/5"
      }`}
    >
      <span className="text-lg shrink-0 mt-0.5">{TYPE_ICON[n.notifType]}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          {n.title}
        </p>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {n.message}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {timeAgo(n.createdAt)}
        </p>
      </div>
      {!n.isRead && (
        <button
          type="button"
          data-ocid={`notification.mark_read.${index}`}
          onClick={onMarkRead}
          className="shrink-0 w-2 h-2 rounded-full bg-primary mt-1.5 hover:bg-primary/70 transition-colors duration-200"
          aria-label="Mark as read"
        />
      )}
    </div>
  );
}
