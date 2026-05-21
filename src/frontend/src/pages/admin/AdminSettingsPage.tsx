import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { useAdminUpdateCredentials } from "@/hooks/use-admin-store";
import { Bell, Globe, KeyRound, Palette, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminSettingsPage() {
  const { currentUser } = useAuth();
  const updateCredentials = useAdminUpdateCredentials();

  const [defaultTheme, setDefaultTheme] = useState("light");
  const [allowThemeChange, setAllowThemeChange] = useState(true);
  const [require2FA, setRequire2FA] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("60");

  // Credentials form
  const [newEmail, setNewEmail] = useState("");
  const [currPassword, setCurrPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleCredentialsSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword && newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    if (!currPassword) {
      toast.error("Current password is required");
      return;
    }
    try {
      await updateCredentials.mutateAsync({
        newEmail: newEmail.trim() || null,
        currPassword,
        newPassword: newPassword.trim() || null,
      });
      toast.success("Admin credentials updated successfully");
      setCurrPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setNewEmail("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update credentials",
      );
    }
  };

  return (
    <div
      className="p-6 max-w-4xl mx-auto space-y-6"
      data-ocid="admin_settings.page"
    >
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Admin Settings
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Configure platform-wide settings
        </p>
      </div>

      <Tabs defaultValue="appearance">
        <TabsList
          data-ocid="admin_settings.tabs"
          className="flex-wrap h-auto gap-1"
        >
          <TabsTrigger
            value="appearance"
            data-ocid="admin_settings.appearance_tab"
          >
            <Palette size={14} className="mr-1.5" /> Appearance
          </TabsTrigger>
          <TabsTrigger
            value="credentials"
            data-ocid="admin_settings.credentials_tab"
          >
            <KeyRound size={14} className="mr-1.5" /> Credentials
          </TabsTrigger>
          <TabsTrigger value="security" data-ocid="admin_settings.security_tab">
            <Shield size={14} className="mr-1.5" /> Security
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            data-ocid="admin_settings.notifications_tab"
          >
            <Bell size={14} className="mr-1.5" /> Notifications
          </TabsTrigger>
          <TabsTrigger value="general" data-ocid="admin_settings.general_tab">
            <Globe size={14} className="mr-1.5" /> General
          </TabsTrigger>
        </TabsList>

        {/* Credentials Tab */}
        <TabsContent value="credentials" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Admin Login Credentials
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form
                onSubmit={handleCredentialsSave}
                className="space-y-5 max-w-md"
              >
                <div className="space-y-2">
                  <Label>Current Email</Label>
                  <Input
                    value={currentUser?.email ?? ""}
                    readOnly
                    className="bg-muted/40"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-email">
                    New Email{" "}
                    <span className="text-muted-foreground text-xs">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="new-email"
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="Leave blank to keep current email"
                    data-ocid="admin_settings.new_email_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="curr-pw">
                    Current Password <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="curr-pw"
                    type="password"
                    value={currPassword}
                    onChange={(e) => setCurrPassword(e.target.value)}
                    placeholder="Your current password"
                    required
                    data-ocid="admin_settings.curr_password_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-pw">
                    New Password{" "}
                    <span className="text-muted-foreground text-xs">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="new-pw"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Leave blank to keep current password"
                    data-ocid="admin_settings.new_password_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-pw">Confirm New Password</Label>
                  <Input
                    id="confirm-pw"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat new password"
                    data-ocid="admin_settings.confirm_password_input"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={updateCredentials.isPending}
                  data-ocid="admin_settings.save_credentials_button"
                >
                  {updateCredentials.isPending
                    ? "Saving…"
                    : "Update Credentials"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Theme Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>Default Theme</Label>
                <Select value={defaultTheme} onValueChange={setDefaultTheme}>
                  <SelectTrigger
                    data-ocid="admin_settings.default_theme_select"
                    className="w-48"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="glassmorphism">Glassmorphism</SelectItem>
                    <SelectItem value="material">Material</SelectItem>
                    <SelectItem value="minimal">Minimal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Allow Users to Change Theme</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Users can override the default theme
                  </p>
                </div>
                <Switch
                  data-ocid="admin_settings.allow_theme_toggle"
                  checked={allowThemeChange}
                  onCheckedChange={setAllowThemeChange}
                />
              </div>
              <div className="space-y-2">
                <Label>App Name</Label>
                <Input
                  data-ocid="admin_settings.app_name_input"
                  defaultValue="MailFlow"
                  className="max-w-sm"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Security Policies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Require 2FA for All Users</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Force two-factor authentication
                  </p>
                </div>
                <Switch
                  data-ocid="admin_settings.require_2fa_toggle"
                  checked={require2FA}
                  onCheckedChange={setRequire2FA}
                />
              </div>
              <div className="space-y-2">
                <Label>Session Timeout (minutes)</Label>
                <Input
                  data-ocid="admin_settings.session_timeout_input"
                  type="number"
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  className="w-32"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Geo-login Alerts</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Alert users on login from new locations
                  </p>
                </div>
                <Switch
                  data-ocid="admin_settings.geo_alerts_toggle"
                  defaultChecked
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Notification Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {[
                {
                  label: "Security alerts",
                  desc: "Brute-force, suspicious logins",
                  id: "admin_settings.security_alerts_toggle",
                },
                {
                  label: "Password reset requests",
                  desc: "Notify admin on user reset requests",
                  id: "admin_settings.pw_reset_alerts_toggle",
                },
                {
                  label: "New user registrations",
                  desc: "Alert when new accounts are created",
                  id: "admin_settings.new_user_alerts_toggle",
                },
                {
                  label: "Storage quota warnings",
                  desc: "Alert when users exceed 90% quota",
                  id: "admin_settings.storage_alerts_toggle",
                },
              ].map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between"
                >
                  <div>
                    <Label>{item.label}</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <Switch data-ocid={item.id} defaultChecked />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* General Tab */}
        <TabsContent value="general" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">General Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Default Storage Quota (GB)</Label>
                <Input
                  data-ocid="admin_settings.quota_input"
                  type="number"
                  defaultValue="15"
                  className="w-32"
                />
              </div>
              <div className="space-y-2">
                <Label>Max Attachment Size (MB)</Label>
                <Input
                  data-ocid="admin_settings.attachment_limit_input"
                  type="number"
                  defaultValue="25"
                  className="w-32"
                />
              </div>
              <Button
                type="button"
                data-ocid="admin_settings.save_button"
                className="mt-2"
              >
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
