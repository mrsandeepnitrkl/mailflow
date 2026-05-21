import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import type { Theme } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Layers,
  LogOut,
  Moon,
  Palette,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const THEME_ICONS: Record<Theme, React.ReactNode> = {
  light: <Sun size={14} />,
  dark: <Moon size={14} />,
  glassmorphism: <Layers size={14} />,
  material: <Palette size={14} />,
  minimal: <span className="text-xs font-mono">M</span>,
};

const THEME_LABELS: Record<Theme, string> = {
  light: "Light",
  dark: "Dark",
  glassmorphism: "Glass",
  material: "Material",
  minimal: "Minimal",
};

export function UserAvatarMenu() {
  const { currentUser, logout } = useAuth();
  const { theme, setTheme, themes } = useTheme();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showThemes, setShowThemes] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const initials = currentUser?.displayName
    ? currentUser.displayName
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : (currentUser?.email?.slice(0, 2).toUpperCase() ?? "??");

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
        setShowThemes(false);
      }
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <div ref={ref} className="relative" data-ocid="user_menu.popover">
      <button
        type="button"
        data-ocid="user_menu.toggle"
        onClick={() => {
          setOpen((o) => !o);
          setShowThemes(false);
        }}
        className="avatar-initials cursor-pointer hover:ring-2 hover:ring-primary/40 transition-smooth"
        aria-label="User menu"
      >
        {initials}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-56 bg-card border border-border rounded-2xl shadow-elevated overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <p className="font-semibold text-sm text-foreground truncate">
              {currentUser?.displayName || "User"}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {currentUser?.email}
            </p>
          </div>

          {!showThemes ? (
            <div className="py-1">
              <MenuItem
                icon={<User size={15} />}
                label="Profile"
                ocid="user_menu.profile_link"
                onClick={() => {
                  navigate({ to: "/settings" });
                  setOpen(false);
                }}
              />
              <MenuItem
                icon={<Settings size={15} />}
                label="Settings"
                ocid="user_menu.settings_link"
                onClick={() => {
                  navigate({ to: "/settings" });
                  setOpen(false);
                }}
              />
              <MenuItem
                icon={<Palette size={15} />}
                label="Theme"
                ocid="user_menu.theme_button"
                onClick={() => setShowThemes(true)}
                suffix={
                  <span className="text-xs text-muted-foreground capitalize">
                    {theme}
                  </span>
                }
              />
              <div className="border-t border-border my-1" />
              <MenuItem
                icon={<LogOut size={15} />}
                label="Sign out"
                ocid="user_menu.logout_button"
                onClick={handleLogout}
                danger
              />
            </div>
          ) : (
            <div className="py-1">
              <button
                type="button"
                onClick={() => setShowThemes(false)}
                className="flex items-center gap-2 w-full px-4 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                ← Back
              </button>
              {themes.map((t) => (
                <button
                  key={t}
                  type="button"
                  data-ocid={`user_menu.theme_${t}`}
                  onClick={() => {
                    setTheme(t);
                    setOpen(false);
                    setShowThemes(false);
                  }}
                  className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-colors duration-200 ${
                    t === theme
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <span className="shrink-0">{THEME_ICONS[t]}</span>
                  <span>{THEME_LABELS[t]}</span>
                  {t === theme && (
                    <span className="ml-auto text-primary">✓</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MenuItem({
  icon,
  label,
  ocid,
  onClick,
  suffix,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  ocid: string;
  onClick: () => void;
  suffix?: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-colors duration-200 ${
        danger
          ? "text-destructive hover:bg-destructive/10"
          : "text-foreground hover:bg-muted"
      }`}
    >
      <span className="shrink-0">{icon}</span>
      <span className="flex-1 text-left">{label}</span>
      {suffix}
    </button>
  );
}
