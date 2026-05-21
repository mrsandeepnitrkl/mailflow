import { createActor } from "@/backend";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { unwrapResult } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  Bell,
  ChevronRight,
  Filter,
  Palmtree,
  PenSquare,
  Shield,
  Sparkles,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const NAV_ITEMS = [
  { label: "Profile", href: "/settings", icon: User },
  { label: "Signature", href: "/settings/signature", icon: PenSquare },
  { label: "Filters & Rules", href: "/settings/filters", icon: Filter },
  { label: "Notifications", href: "/settings/notifications", icon: Bell },
  { label: "Vacation Responder", href: "/settings/vacation", icon: Palmtree },
  { label: "AI Features", href: "/settings/ai", icon: Sparkles },
  { label: "Security", href: "/settings/security", icon: Shield },
];

function formatBytes(bytes: bigint) {
  const n = Number(bytes);
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
  return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`;
}

export default function SettingsPage() {
  const { currentUser, refreshUser, sessionToken } = useAuth();
  const { theme, setTheme, themes } = useTheme();
  const { actor } = useActor(createActor);
  const [displayName, setDisplayName] = useState(
    currentUser?.displayName ?? "",
  );
  const [saving, setSaving] = useState(false);

  const storageUsed = Number(currentUser?.storageUsed ?? 0);
  const storageQuota = Number(currentUser?.storageQuota ?? 1);
  const storagePercent = Math.min(100, (storageUsed / storageQuota) * 100);

  async function handleSaveProfile() {
    if (!actor || !currentUser) return;
    setSaving(true);
    try {
      await unwrapResult(
        await actor.updateUser(sessionToken ?? "", {
          ...currentUser,
          displayName,
        } as import("@/backend").User),
      );
      await refreshUser();
      toast.success("Profile saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex min-h-full">
      {/* Profile section */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-2xl mx-auto p-6 space-y-8">
          <div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Profile
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Manage your account information
            </p>
          </div>

          {/* Avatar */}
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 text-lg">
              <AvatarFallback className="bg-primary/20 text-primary font-bold">
                {(currentUser?.displayName ?? currentUser?.email ?? "U")
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">
                {currentUser?.displayName || "No name set"}
              </p>
              <p className="text-sm text-muted-foreground">
                {currentUser?.email}
              </p>
            </div>
          </div>

          <Separator />

          {/* Profile fields */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="displayName">Display name</Label>
              <Input
                id="displayName"
                data-ocid="settings.profile.display_name_input"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your display name"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Email address</Label>
              <Input
                value={currentUser?.email ?? ""}
                readOnly
                className="opacity-70 cursor-not-allowed"
                data-ocid="settings.profile.email_display"
              />
            </div>
          </div>

          {/* Storage usage */}
          <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Storage</span>
              <span className="text-muted-foreground">
                {formatBytes(currentUser?.storageUsed ?? BigInt(0))} /{" "}
                {formatBytes(currentUser?.storageQuota ?? BigInt(1073741824))}
              </span>
            </div>
            <Progress
              value={storagePercent}
              className="h-2"
              data-ocid="settings.profile.storage_bar"
            />
            <p className="text-xs text-muted-foreground">
              {storagePercent.toFixed(1)}% used
            </p>
          </div>

          {/* Theme selector */}
          <div className="space-y-3">
            <Label>Theme</Label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {themes.map((t) => (
                <button
                  key={t}
                  type="button"
                  data-ocid={`settings.theme.${t}`}
                  onClick={() => setTheme(t)}
                  className={`px-3 py-2 rounded-lg border text-xs font-medium capitalize transition-all duration-150 ${
                    theme === t
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background hover:bg-muted text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-1">
            {NAV_ITEMS.slice(1).map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                to={href as "/settings"}
                className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-muted transition-colors duration-150 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon size={15} className="text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {label}
                  </span>
                </div>
                <ChevronRight
                  size={16}
                  className="text-muted-foreground group-hover:text-foreground transition-colors"
                />
              </Link>
            ))}
          </div>

          <Button
            onClick={handleSaveProfile}
            disabled={saving}
            data-ocid="settings.profile.save_button"
            className="w-full sm:w-auto"
          >
            {saving ? "Saving…" : "Save profile"}
          </Button>
        </div>
      </div>
    </div>
  );
}
