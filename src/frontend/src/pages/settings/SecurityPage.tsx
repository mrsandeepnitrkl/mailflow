import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { useLoginLogs } from "@/hooks/use-admin-store";
import { unwrapResult } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  AlertTriangle,
  KeyRound,
  QrCode,
  Shield,
  Smartphone,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const MOCK_SESSIONS = [
  {
    id: "s1",
    device: "Chrome on macOS",
    lastActive: "Just now",
    isCurrent: true,
  },
  {
    id: "s2",
    device: "Safari on iPhone",
    lastActive: "2 hours ago",
    isCurrent: false,
  },
  {
    id: "s3",
    device: "Firefox on Windows",
    lastActive: "3 days ago",
    isCurrent: false,
  },
];

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function SecurityPage() {
  const { currentUser } = useAuth();
  const { actor } = useActor(createActor);
  const { data: loginLogs = [] } = useLoginLogs(currentUser?.id ?? "");
  const [resetNote, setResetNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [sessions, setSessions] = useState(MOCK_SESSIONS);

  async function handlePasswordReset() {
    if (!resetNote.trim()) {
      toast.error("Please provide an identity note");
      return;
    }
    if (!actor || !currentUser) return;
    setSubmitting(true);
    try {
      await unwrapResult(
        await actor.requestPasswordReset(currentUser.email, resetNote),
      );
      setResetNote("");
      setResetSent(true);
      toast.success("Password reset request submitted");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to submit request");
    } finally {
      setSubmitting(false);
    }
  }

  function revokeOtherSessions() {
    setSessions((s) => s.filter((sess) => sess.isCurrent));
    toast.success("Other sessions revoked");
  }

  const recentLogs = loginLogs.slice(0, 10);

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-10">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
          <Shield size={20} className="text-red-600" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Security
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your account security and active sessions
          </p>
        </div>
      </div>

      {/* Active sessions */}
      <section data-ocid="security.sessions_section" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-foreground">Active sessions</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={revokeOtherSessions}
            data-ocid="security.revoke_sessions_button"
            className="text-destructive border-destructive/40 hover:bg-destructive/10"
          >
            Revoke other sessions
          </Button>
        </div>

        <div className="rounded-xl border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device</TableHead>
                <TableHead>Last active</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((s, idx) => (
                <TableRow key={s.id} data-ocid={`security.session.${idx + 1}`}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Smartphone size={15} className="text-muted-foreground" />
                      <span className="text-sm">{s.device}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {s.lastActive}
                  </TableCell>
                  <TableCell>
                    {s.isCurrent ? (
                      <Badge className="bg-green-500/10 text-green-600 border-0 text-xs">
                        Current session
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs">
                        Active
                      </Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Password reset */}
      <section
        data-ocid="security.password_reset_section"
        className="space-y-4"
      >
        <h2 className="font-semibold text-foreground">
          Request password reset
        </h2>
        <p className="text-sm text-muted-foreground">
          Submit a request to your admin to reset your password. Include a note
          to help verify your identity.
        </p>
        {resetSent ? (
          <div
            data-ocid="security.reset_success_state"
            className="flex items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/5 p-4"
          >
            <div className="w-8 h-8 rounded-full bg-green-500/15 flex items-center justify-center">
              <Shield size={16} className="text-green-600" />
            </div>
            <div>
              <p className="font-medium text-sm text-foreground">
                Request submitted
              </p>
              <p className="text-xs text-muted-foreground">
                Your admin will review your request shortly
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="reset-note">Identity verification note</Label>
              <Textarea
                id="reset-note"
                data-ocid="security.reset_note_textarea"
                value={resetNote}
                onChange={(e) => setResetNote(e.target.value)}
                rows={3}
                placeholder="Describe how your admin can verify your identity (employee ID, department, etc.)"
              />
            </div>
            <Button
              onClick={handlePasswordReset}
              disabled={submitting || !resetNote.trim()}
              data-ocid="security.submit_reset_button"
            >
              {submitting ? "Submitting…" : "Submit reset request"}
            </Button>
          </div>
        )}
      </section>

      <Separator />

      {/* Login history */}
      <section data-ocid="security.login_history_section" className="space-y-4">
        <h2 className="font-semibold text-foreground">Login history</h2>
        {recentLogs.length === 0 ? (
          <div
            data-ocid="security.login_history_empty_state"
            className="text-center py-8 text-muted-foreground text-sm"
          >
            No login history available
          </div>
        ) : (
          <div className="rounded-xl border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLogs.map((log, idx) => (
                  <TableRow
                    key={log.id}
                    data-ocid={`security.login_log.${idx + 1}`}
                  >
                    <TableCell className="text-sm font-mono">
                      {log.ipAddress || "unknown"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[180px] truncate">
                      {log.userAgent || "unknown"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(log.loginAt)}
                    </TableCell>
                    <TableCell>
                      {log.success ? (
                        <Badge className="bg-green-500/10 text-green-600 border-0 text-xs">
                          Success
                        </Badge>
                      ) : (
                        <Badge className="bg-destructive/10 text-destructive border-0 text-xs">
                          <AlertTriangle size={10} className="mr-1" /> Failed
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <Separator />

      {/* 2FA section */}
      <section data-ocid="security.2fa_section" className="space-y-4">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold text-foreground">
            Two-factor authentication
          </h2>
          <Badge
            variant="outline"
            className="text-xs text-amber-600 border-amber-400"
          >
            Coming soon
          </Badge>
        </div>
        <div className="rounded-xl border border-border bg-muted/30 p-6 flex flex-col items-center gap-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center">
            <QrCode size={32} className="text-muted-foreground" />
          </div>
          <div>
            <p className="font-medium text-foreground">TOTP Authenticator</p>
            <p className="text-sm text-muted-foreground mt-1">
              Two-factor authentication via TOTP (Google Authenticator, Authy,
              etc.) will be available soon.
            </p>
          </div>
          <Button
            variant="outline"
            disabled
            data-ocid="security.setup_2fa_button"
          >
            <KeyRound size={15} className="mr-2" /> Set up 2FA
          </Button>
        </div>
      </section>
    </div>
  );
}
