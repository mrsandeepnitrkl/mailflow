import { Link, useRouterState } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";
import {
  Bell,
  ChevronLeft,
  Filter,
  Palmtree,
  PenSquare,
  Shield,
  Sparkles,
  User,
} from "lucide-react";

export const SETTINGS_NAV = [
  { label: "Profile", href: "/settings", icon: User },
  { label: "Signature", href: "/settings/signature", icon: PenSquare },
  { label: "Filters & Rules", href: "/settings/filters", icon: Filter },
  { label: "Notifications", href: "/settings/notifications", icon: Bell },
  { label: "Vacation", href: "/settings/vacation", icon: Palmtree },
  { label: "AI Features", href: "/settings/ai", icon: Sparkles },
  { label: "Security", href: "/settings/security", icon: Shield },
];

export function SettingsLayout() {
  const location = useRouterState({ select: (s) => s.location.pathname });
  const isRoot = location === "/settings";

  return (
    <div className="flex h-full min-h-0">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 bg-card border-r border-border">
        <div className="px-4 pt-5 pb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Settings
          </h2>
        </div>
        <nav className="flex-1 overflow-y-auto pb-4">
          {SETTINGS_NAV.map(({ label, href, icon: Icon }) => {
            const active = location === href;
            return (
              <Link
                key={href}
                to={href as "/settings"}
                data-ocid={`settings.nav.${label.toLowerCase().replace(/\s+/g, "_")}`}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "bg-primary/10 text-primary border-r-2 border-primary"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon size={16} className="shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile layout */}
      <div className="flex flex-col flex-1 min-w-0 min-h-0">
        {/* Mobile top bar: back arrow on sub-pages, chips nav always visible */}
        <div className="md:hidden flex flex-col border-b border-border bg-card shrink-0">
          {/* Back button on sub-pages */}
          {!isRoot && (
            <div className="flex items-center gap-2 px-4 pt-3 pb-1">
              <Link
                to="/settings"
                data-ocid="settings.back_button"
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                <ChevronLeft size={16} />
                Back to Settings
              </Link>
            </div>
          )}
          {/* Horizontal scrollable chips */}
          <div
            className="flex overflow-x-auto gap-1.5 px-4 py-2 scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {SETTINGS_NAV.map(({ label, href, icon: Icon }) => {
              const active = location === href;
              return (
                <Link
                  key={href}
                  to={href as "/settings"}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors duration-150 shrink-0 ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  <Icon size={12} className="shrink-0" />
                  {label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Page content scrollable area */}
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
