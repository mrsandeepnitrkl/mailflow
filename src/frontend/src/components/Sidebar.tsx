import { ComposeButton } from "@/components/ComposeButton";
import { useAuth } from "@/contexts/AuthContext";
import { useLabels } from "@/hooks/use-email-store";
import { Link, useLocation } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Clock,
  File,
  Globe,
  Inbox,
  LayoutDashboard,
  Send,
  Settings,
  Shield,
  Star,
  Tag,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

interface SidebarProps {
  onCompose: () => void;
  onClose?: () => void;
  collapsed?: boolean;
}

const MAIL_FOLDERS = [
  { id: "inbox", label: "Inbox", icon: Inbox },
  { id: "starred", label: "Starred", icon: Star },
  { id: "important", label: "Important", icon: Bookmark },
  { id: "sent", label: "Sent", icon: Send },
  { id: "drafts", label: "Drafts", icon: File },
  { id: "scheduled", label: "Scheduled", icon: Clock },
  { id: "spam", label: "Spam", icon: AlertTriangle },
  { id: "trash", label: "Trash", icon: Trash2 },
];

const ADMIN_LINKS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/groups", label: "Groups", icon: Users },
  { to: "/admin/domains", label: "Domains", icon: Globe },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export function Sidebar({
  onCompose,
  onClose,
  collapsed = false,
}: SidebarProps) {
  const { currentUser, isAdmin } = useAuth();
  const location = useLocation();
  const [labelsExpanded, setLabelsExpanded] = useState(true);
  const [adminExpanded, setAdminExpanded] = useState(true);
  const labels = useLabels(currentUser?.id ?? "");
  const currentPath = location.pathname;

  const isActive = (path: string, exact = false) =>
    exact ? currentPath === path : currentPath.startsWith(path);

  return (
    <div
      className={`flex flex-col h-full bg-card border-r border-border ${
        collapsed ? "w-16 items-center" : "w-64"
      } transition-smooth`}
    >
      {/* Header / Logo */}
      <div
        className={`flex items-center ${
          collapsed ? "justify-center py-4" : "justify-between px-4 py-4"
        } border-b border-border`}
      >
        {!collapsed && (
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-primary">
              <span className="text-primary-foreground text-sm font-bold">
                M
              </span>
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              MailFlow
            </span>
          </Link>
        )}
        {collapsed && (
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-primary">
            <span className="text-primary-foreground text-sm font-bold">M</span>
          </div>
        )}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Compose Button */}
      <div className={`${collapsed ? "py-3 px-2" : "p-3"}`}>
        <ComposeButton onCompose={onCompose} collapsed={collapsed} />
      </div>

      {/* Scrollable nav */}
      <nav className="flex-1 overflow-y-auto py-2 space-y-0.5">
        {/* Mail Folders */}
        <SectionLabel collapsed={collapsed} label="Mail" />
        {MAIL_FOLDERS.map((f) => {
          const Icon = f.icon;
          const active = currentPath === `/mail/${f.id}`;
          return (
            <Link
              key={f.id}
              to="/mail/$folder"
              params={{ folder: f.id }}
              data-ocid={`sidebar.${f.id}_link`}
              className={`flex items-center gap-3 px-3 py-2 mx-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                active
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/80 hover:bg-muted hover:text-foreground"
              } ${collapsed ? "justify-center" : ""}`}
              title={collapsed ? f.label : undefined}
            >
              <Icon size={17} className="shrink-0" />
              {!collapsed && <span className="flex-1">{f.label}</span>}
            </Link>
          );
        })}

        {/* Labels */}
        {!collapsed && (
          <>
            <button
              type="button"
              onClick={() => setLabelsExpanded((e) => !e)}
              className="flex items-center gap-2 w-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-200 mt-2"
            >
              <Tag size={13} />
              <span>Labels</span>
              {labelsExpanded ? (
                <ChevronDown size={12} className="ml-auto" />
              ) : (
                <ChevronRight size={12} className="ml-auto" />
              )}
            </button>
            {labelsExpanded && (
              <div className="space-y-0.5">
                {(labels.data ?? []).map((l, i) => (
                  <Link
                    key={l.id}
                    to="/mail/$folder"
                    params={{ folder: `label-${l.id}` }}
                    data-ocid={`sidebar.label.${i + 1}`}
                    className={`flex items-center gap-3 px-3 py-1.5 mx-2 rounded-xl text-sm transition-colors duration-200 ${
                      isActive(`/mail/label-${l.id}`)
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/70 hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: l.color }}
                    />
                    <span className="truncate">{l.name}</span>
                  </Link>
                ))}
                {(labels.data ?? []).length === 0 && (
                  <p className="px-5 py-2 text-xs text-muted-foreground">
                    No labels yet
                  </p>
                )}
              </div>
            )}
          </>
        )}

        {/* Admin Section */}
        {isAdmin && (
          <>
            {!collapsed && (
              <button
                type="button"
                onClick={() => setAdminExpanded((e) => !e)}
                className="flex items-center gap-2 w-full px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors duration-200 mt-4"
              >
                <Shield size={13} />
                <span>Admin</span>
                {adminExpanded ? (
                  <ChevronDown size={12} className="ml-auto" />
                ) : (
                  <ChevronRight size={12} className="ml-auto" />
                )}
              </button>
            )}
            {(adminExpanded || collapsed) &&
              ADMIN_LINKS.map((a) => {
                const Icon = a.icon;
                const active = isActive(a.to, a.exact);
                return (
                  <Link
                    key={a.to}
                    to={a.to as "/admin"}
                    data-ocid={`sidebar.admin_${a.label.toLowerCase()}_link`}
                    className={`flex items-center gap-3 px-3 py-2 mx-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-foreground/80 hover:bg-muted hover:text-foreground"
                    } ${collapsed ? "justify-center" : ""}`}
                    title={collapsed ? a.label : undefined}
                  >
                    <Icon size={17} className="shrink-0" />
                    {!collapsed && <span className="flex-1">{a.label}</span>}
                  </Link>
                );
              })}
          </>
        )}
      </nav>

      {/* Storage usage */}
      {!collapsed && currentUser && (
        <div className="px-4 py-3 border-t border-border">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Storage</span>
            <span>
              {formatBytes(Number(currentUser.storageUsed))} /{" "}
              {formatBytes(Number(currentUser.storageQuota))}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-smooth"
              style={{
                width: `${Math.min(100, (Number(currentUser.storageUsed) / Number(currentUser.storageQuota)) * 100)}%`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function SectionLabel({
  collapsed,
  label,
}: { collapsed: boolean; label: string }) {
  if (collapsed) return null;
  return (
    <p className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {label}
    </p>
  );
}

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)}GB`;
}
