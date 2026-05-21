import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useAdminChangeUserPassword,
  usePasswordResetRequests,
  useResolvePasswordReset,
  useUsers,
} from "@/hooks/use-admin-store";
import { PasswordResetStatus } from "@/types";
import type { PasswordResetRequest } from "@/types";
import { CheckCircle, Clock, Key, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function StatusBadge({ status }: { status: PasswordResetStatus }) {
  if (status === PasswordResetStatus.Pending)
    return (
      <Badge className="bg-yellow-500/20 text-yellow-700 border-yellow-500/30 gap-1">
        <Clock size={11} /> Pending
      </Badge>
    );
  if (status === PasswordResetStatus.Approved)
    return (
      <Badge className="bg-green-500/20 text-green-700 border-green-500/30 gap-1">
        <CheckCircle size={11} /> Approved
      </Badge>
    );
  return (
    <Badge variant="destructive" className="gap-1">
      <XCircle size={11} /> Rejected
    </Badge>
  );
}

function ApproveDialog({
  request,
  userName,
  onClose,
}: {
  request: PasswordResetRequest | null;
  userName: string;
  onClose: () => void;
}) {
  const [tempPw, setTempPw] = useState("");
  const changePassword = useAdminChangeUserPassword();
  const resolveReset = useResolvePasswordReset();

  const handleApprove = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!request) return;
    try {
      // Set the new temporary password
      await changePassword.mutateAsync({
        userId: request.userId,
        tempPassword: tempPw,
      });
      // Mark request as approved
      await resolveReset.mutateAsync({
        requestId: request.id,
        status: PasswordResetStatus.Approved,
      });
      toast.success(
        `Request approved. Temporary password set for ${userName}.`,
      );
      onClose();
      setTempPw("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    }
  };

  return (
    <Dialog open={!!request} onOpenChange={(v) => !v && onClose()}>
      <DialogContent data-ocid="approve_reset.dialog">
        <DialogHeader>
          <DialogTitle>Approve Reset — {userName}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleApprove} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="approve-pw">Set Temporary Password</Label>
            <Input
              id="approve-pw"
              type="password"
              value={tempPw}
              onChange={(e) => setTempPw(e.target.value)}
              placeholder="Temporary password for the user"
              required
              data-ocid="approve_reset.password_input"
            />
            <p className="text-xs text-muted-foreground">
              User will be required to change this on next login.
            </p>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="approve_reset.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={changePassword.isPending || resolveReset.isPending}
              data-ocid="approve_reset.confirm_button"
            >
              {changePassword.isPending || resolveReset.isPending
                ? "Saving…"
                : "Approve & Set Password"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function AdminPasswordResetsPage() {
  const { data: requests = [], isLoading } = usePasswordResetRequests();
  const { data: users = [] } = useUsers();
  const resolveReset = useResolvePasswordReset();
  const [approveTarget, setApproveTarget] =
    useState<PasswordResetRequest | null>(null);

  const getUserName = (userId: string) =>
    users.find((u) => u.id === userId)?.displayName ?? userId;
  const getUserEmail = (userId: string) =>
    users.find((u) => u.id === userId)?.email ?? "";

  const handleReject = async (req: PasswordResetRequest) => {
    try {
      await resolveReset.mutateAsync({
        requestId: req.id,
        status: PasswordResetStatus.Rejected,
      });
      toast.success("Request rejected.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    }
  };

  const pendingCount = requests.filter(
    (r) => r.status === PasswordResetStatus.Pending,
  ).length;

  return (
    <div
      className="p-6 max-w-4xl mx-auto space-y-6"
      data-ocid="admin_pw_resets.page"
    >
      <div>
        <h1 className="font-display font-bold text-2xl text-foreground">
          Password Reset Requests
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {pendingCount} pending request{pendingCount !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="space-y-4">
        {isLoading && (
          <p className="text-muted-foreground text-sm py-8 text-center">
            Loading requests…
          </p>
        )}
        {!isLoading &&
          requests.map((req, i) => {
            const name = getUserName(req.userId);
            const email = getUserEmail(req.userId);
            return (
              <Card
                key={req.id}
                className="border-border"
                data-ocid={`admin_pw_resets.item.${i + 1}`}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-foreground">
                          {name}
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">
                          {email}
                        </span>
                        <StatusBadge status={req.status} />
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        {req.requestNote}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(
                          Number(req.requestedAt) / 1_000_000,
                        ).toLocaleString()}
                      </p>
                    </div>

                    {req.status === PasswordResetStatus.Pending && (
                      <div className="flex gap-2 shrink-0">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="gap-1.5 text-green-700 border-green-500/40 hover:bg-green-500/10"
                          onClick={() => setApproveTarget(req)}
                          data-ocid={`admin_pw_resets.approve_button.${i + 1}`}
                        >
                          <CheckCircle size={14} /> Approve
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          className="gap-1.5 text-destructive border-destructive/40 hover:bg-destructive/10"
                          onClick={() => handleReject(req)}
                          disabled={resolveReset.isPending}
                          data-ocid={`admin_pw_resets.reject_button.${i + 1}`}
                        >
                          <XCircle size={14} /> Reject
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          className="gap-1.5"
                          onClick={() => setApproveTarget(req)}
                          data-ocid={`admin_pw_resets.manual_reset_button.${i + 1}`}
                        >
                          <Key size={14} /> Manual Reset
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        {!isLoading && requests.length === 0 && (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="admin_pw_resets.empty_state"
          >
            No reset requests.
          </div>
        )}
      </div>

      <ApproveDialog
        request={approveTarget}
        userName={approveTarget ? getUserName(approveTarget.userId) : ""}
        onClose={() => setApproveTarget(null)}
      />
    </div>
  );
}
