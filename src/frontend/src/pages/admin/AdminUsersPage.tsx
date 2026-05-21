import type { PublicUser } from "@/backend";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useAdminChangeUserPassword,
  useAdminCreateUser,
  useDeleteUser,
  useLockUser,
  useSuspendUser,
  useUnlockUser,
  useUsers,
} from "@/hooks/use-admin-store";
import { UserRole, UserStatus } from "@/types";
import {
  Key,
  Lock,
  MoreVertical,
  Search,
  ShieldCheck,
  Trash2,
  Unlock,
  UserMinus,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function StatusBadge({ status }: { status: UserStatus }) {
  if (status === UserStatus.Active)
    return (
      <Badge className="bg-green-500/20 text-green-700 border-green-500/30">
        Active
      </Badge>
    );
  if (status === UserStatus.Locked)
    return <Badge variant="destructive">Locked</Badge>;
  return <Badge variant="secondary">Suspended</Badge>;
}

function StorageBar({ used, quota }: { used: bigint; quota: bigint }) {
  const pct =
    quota > BigInt(0) ? Math.min(100, Number((used * BigInt(100)) / quota)) : 0;
  const gb = (n: bigint) => (Number(n) / 1e9).toFixed(1);
  return (
    <div className="flex flex-col items-end gap-1">
      <span className="text-xs text-muted-foreground">
        {gb(used)} / {gb(quota)} GB
      </span>
      <div className="w-20 h-1.5 rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function CreateUserDialog({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.User);
  const createUser = useAdminCreateUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUser.mutateAsync({ email, displayName, tempPassword, role });
      toast.success(
        `User ${email} created. They must change their password on first login.`,
      );
      onClose();
      setEmail("");
      setDisplayName("");
      setTempPassword("");
      setRole(UserRole.User);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to create user");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent data-ocid="create_user.dialog">
        <DialogHeader>
          <DialogTitle>Create New User</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cu-email">Email Address</Label>
            <Input
              id="cu-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@mailflow.com"
              required
              data-ocid="create_user.email_input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cu-name">Display Name</Label>
            <Input
              id="cu-name"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Full Name"
              required
              data-ocid="create_user.name_input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cu-pw">Temporary Password</Label>
            <Input
              id="cu-pw"
              type="password"
              value={tempPassword}
              onChange={(e) => setTempPassword(e.target.value)}
              placeholder="Set a temporary password"
              required
              data-ocid="create_user.password_input"
            />
          </div>
          <div className="space-y-2">
            <Label>Role</Label>
            <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
              <SelectTrigger data-ocid="create_user.role_select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={UserRole.User}>User</SelectItem>
                <SelectItem value={UserRole.Admin}>Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="create_user.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createUser.isPending}
              data-ocid="create_user.submit_button"
            >
              {createUser.isPending ? "Creating…" : "Create User"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function ResetPasswordDialog({
  user,
  onClose,
}: {
  user: PublicUser | null;
  onClose: () => void;
}) {
  const [newPw, setNewPw] = useState("");
  const changePassword = useAdminChangeUserPassword();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    try {
      await changePassword.mutateAsync({
        userId: user.id,
        tempPassword: newPw,
      });
      toast.success(
        `Password reset for ${user.displayName}. They must change it on next login.`,
      );
      onClose();
      setNewPw("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to reset password",
      );
    }
  };

  return (
    <Dialog open={!!user} onOpenChange={(v) => !v && onClose()}>
      <DialogContent data-ocid="reset_pw.dialog">
        <DialogHeader>
          <DialogTitle>Reset Password — {user?.displayName}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="rp-pw">New Temporary Password</Label>
            <Input
              id="rp-pw"
              type="password"
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              placeholder="New temporary password"
              required
              data-ocid="reset_pw.password_input"
            />
            <p className="text-xs text-muted-foreground">
              User will be forced to change this on next login.
            </p>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="reset_pw.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={changePassword.isPending}
              data-ocid="reset_pw.confirm_button"
            >
              {changePassword.isPending ? "Saving…" : "Reset Password"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [resetTarget, setResetTarget] = useState<PublicUser | null>(null);

  const { data: users = [], isLoading } = useUsers();
  const lockUser = useLockUser();
  const unlockUser = useUnlockUser();
  const suspendUser = useSuspendUser();
  const deleteUser = useDeleteUser();

  const filtered = users.filter(
    (u) =>
      u.displayName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  const handleLockToggle = async (u: PublicUser) => {
    try {
      if (u.status === UserStatus.Locked) {
        await unlockUser.mutateAsync(u.id);
        toast.success(`${u.displayName} unlocked`);
      } else {
        await lockUser.mutateAsync(u.id);
        toast.success(`${u.displayName} locked`);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    }
  };

  const handleSuspend = async (u: PublicUser) => {
    try {
      await suspendUser.mutateAsync(u.id);
      toast.success(`${u.displayName} suspended`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    }
  };

  const handleDelete = async (u: PublicUser) => {
    if (!confirm(`Delete ${u.displayName}? This cannot be undone.`)) return;
    try {
      await deleteUser.mutateAsync(u.id);
      toast.success(`${u.displayName} deleted`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    }
  };

  return (
    <div
      className="p-6 max-w-7xl mx-auto space-y-6"
      data-ocid="admin_users.page"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            User Management
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {users.length} users registered
          </p>
        </div>
        <Button
          onClick={() => setCreateOpen(true)}
          data-ocid="admin_users.add_button"
          className="gap-2"
        >
          <UserPlus size={16} /> Add User
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              data-ocid="admin_users.search_input"
              placeholder="Search users…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    User
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    Role
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">
                    Storage
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-muted-foreground"
                    >
                      Loading users…
                    </td>
                  </tr>
                ) : (
                  filtered.map((u, i) => (
                    <tr
                      key={u.id}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                      data-ocid={`admin_users.item.${i + 1}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-primary/10 text-primary text-xs">
                              {u.displayName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="font-medium text-foreground truncate">
                              {u.displayName}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {u.email}
                            </p>
                            {u.mustChangePassword && (
                              <span className="text-xs text-yellow-600">
                                Must change password
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          {u.role === UserRole.Admin && (
                            <ShieldCheck size={14} className="text-primary" />
                          )}
                          {u.role}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={u.status} />
                      </td>
                      <td className="px-4 py-3 text-right hidden lg:table-cell">
                        <StorageBar
                          used={u.storageUsed}
                          quota={u.storageQuota}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              data-ocid={`admin_users.actions.${i + 1}`}
                            >
                              <MoreVertical size={16} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => setResetTarget(u)}
                              data-ocid={`admin_users.reset_pw.${i + 1}`}
                            >
                              <Key size={14} /> Reset Password
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleLockToggle(u)}
                              data-ocid={`admin_users.lock.${i + 1}`}
                            >
                              {u.status === UserStatus.Locked ? (
                                <>
                                  <Unlock size={14} /> Unlock
                                </>
                              ) : (
                                <>
                                  <Lock size={14} /> Lock
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="gap-2"
                              onClick={() => handleSuspend(u)}
                              data-ocid={`admin_users.suspend.${i + 1}`}
                            >
                              <UserMinus size={14} /> Suspend
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="gap-2 text-destructive focus:text-destructive"
                              onClick={() => handleDelete(u)}
                              data-ocid={`admin_users.delete_button.${i + 1}`}
                            >
                              <Trash2 size={14} /> Delete User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {!isLoading && filtered.length === 0 && (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="admin_users.empty_state"
              >
                No users found.
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <CreateUserDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
      <ResetPasswordDialog
        user={resetTarget}
        onClose={() => setResetTarget(null)}
      />
    </div>
  );
}
