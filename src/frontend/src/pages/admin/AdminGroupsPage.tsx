import type { PublicUser } from "@/backend";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateGroup,
  useDeleteGroup,
  useGroups,
  useUpdateGroup,
  useUsers,
} from "@/hooks/use-admin-store";
import type { Group } from "@/types";
import {
  ChevronDown,
  ChevronUp,
  Mail,
  Plus,
  Search,
  Trash2,
  UserMinus,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Member management sub-panel ────────────────────────────────────────────

interface MemberPanelProps {
  group: Group;
  allUsers: PublicUser[];
}

function MemberPanel({ group, allUsers }: MemberPanelProps) {
  const updateGroup = useUpdateGroup();
  const [addSearch, setAddSearch] = useState("");

  const members = useMemo(
    () => allUsers.filter((u) => group.memberIds.includes(u.id)),
    [allUsers, group.memberIds],
  );

  const nonMembers = useMemo(
    () =>
      allUsers
        .filter((u) => !group.memberIds.includes(u.id))
        .filter(
          (u) =>
            !addSearch ||
            u.email.toLowerCase().includes(addSearch.toLowerCase()) ||
            u.displayName.toLowerCase().includes(addSearch.toLowerCase()),
        ),
    [allUsers, group.memberIds, addSearch],
  );

  async function removeMember(userId: string) {
    const updated: Group = {
      ...group,
      memberIds: group.memberIds.filter((id) => id !== userId),
    };
    try {
      await updateGroup.mutateAsync(updated);
      toast.success("Member removed");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to remove member");
    }
  }

  async function addMember(userId: string) {
    const updated: Group = {
      ...group,
      memberIds: [...group.memberIds, userId],
    };
    try {
      await updateGroup.mutateAsync(updated);
      setAddSearch("");
      toast.success("Member added");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to add member");
    }
  }

  return (
    <div className="mt-3 border-t pt-3 space-y-3">
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
          Current members ({members.length})
        </p>
        {members.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">No members yet</p>
        ) : (
          <ScrollArea className="max-h-40">
            <ul className="space-y-1 pr-2">
              {members.map((u) => (
                <li
                  key={u.id}
                  className="flex items-center justify-between gap-2 rounded-md px-2 py-1 bg-muted/50"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {u.displayName}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {u.email}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive hover:text-destructive flex-shrink-0"
                    onClick={() => removeMember(u.id)}
                    disabled={updateGroup.isPending}
                    aria-label={`Remove ${u.displayName}`}
                    data-ocid="admin_groups.remove_member_button"
                  >
                    <UserMinus size={13} />
                  </Button>
                </li>
              ))}
            </ul>
          </ScrollArea>
        )}
      </div>

      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
          Add member
        </p>
        <div className="relative mb-2">
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            data-ocid="admin_groups.add_member_search"
            placeholder="Search users…"
            value={addSearch}
            onChange={(e) => setAddSearch(e.target.value)}
            className="pl-8 h-8 text-sm"
          />
        </div>
        {addSearch && (
          <ScrollArea className="max-h-36 border rounded-md">
            {nonMembers.length === 0 ? (
              <p className="text-sm text-muted-foreground p-3">
                No users found
              </p>
            ) : (
              <ul className="divide-y">
                {nonMembers.slice(0, 8).map((u) => (
                  <li key={u.id}>
                    <button
                      type="button"
                      className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-muted/60 transition-colors"
                      onClick={() => addMember(u.id)}
                      disabled={updateGroup.isPending}
                      data-ocid="admin_groups.add_member_button"
                    >
                      <UserPlus
                        size={13}
                        className="text-primary flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">
                          {u.displayName}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {u.email}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        )}
      </div>
    </div>
  );
}

// ─── Create Group Dialog ─────────────────────────────────────────────────────

interface CreateGroupDialogProps {
  open: boolean;
  onClose: () => void;
  allUsers: PublicUser[];
}

function CreateGroupDialog({
  open,
  onClose,
  allUsers,
}: CreateGroupDialogProps) {
  const createGroup = useCreateGroup();
  const [name, setName] = useState("");
  const [aliasEmail, setAliasEmail] = useState("");
  const [description, setDescription] = useState("");
  const [memberSearch, setMemberSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredUsers = useMemo(
    () =>
      allUsers
        .filter((u) => !selectedIds.includes(u.id))
        .filter(
          (u) =>
            !memberSearch ||
            u.email.toLowerCase().includes(memberSearch.toLowerCase()) ||
            u.displayName.toLowerCase().includes(memberSearch.toLowerCase()),
        ),
    [allUsers, selectedIds, memberSearch],
  );

  const selectedUsers = useMemo(
    () => allUsers.filter((u) => selectedIds.includes(u.id)),
    [allUsers, selectedIds],
  );

  function toggleUser(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  async function handleCreate() {
    if (!name.trim() || !aliasEmail.trim()) {
      toast.error("Name and alias email are required");
      return;
    }
    const newGroup: Group = {
      id: "",
      name: name.trim(),
      aliasEmail: aliasEmail.trim(),
      description: description.trim(),
      memberIds: selectedIds,
      createdAt: BigInt(Date.now()),
    };
    try {
      await createGroup.mutateAsync(newGroup);
      toast.success(`Group "${name}" created`);
      setName("");
      setAliasEmail("");
      setDescription("");
      setSelectedIds([]);
      setMemberSearch("");
      onClose();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to create group");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-lg"
        data-ocid="admin_groups.create_dialog"
      >
        <DialogHeader>
          <DialogTitle>Create New Group</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-1">
          <div className="space-y-1">
            <Label htmlFor="grp-name">Group Name</Label>
            <Input
              id="grp-name"
              data-ocid="admin_groups.name_input"
              placeholder="e.g. Support Team"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="grp-alias">Alias Email</Label>
            <Input
              id="grp-alias"
              data-ocid="admin_groups.alias_input"
              placeholder="e.g. support@webmail.in"
              value={aliasEmail}
              onChange={(e) => setAliasEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="grp-desc">Description</Label>
            <Textarea
              id="grp-desc"
              data-ocid="admin_groups.description_input"
              placeholder="Optional description…"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Initial Members</Label>
            {selectedUsers.length > 0 && (
              <div className="flex flex-wrap gap-1.5 p-2 border rounded-md bg-muted/30">
                {selectedUsers.map((u) => (
                  <Badge key={u.id} variant="secondary" className="gap-1 pr-1">
                    <span className="text-xs">{u.displayName}</span>
                    <button
                      type="button"
                      onClick={() => toggleUser(u.id)}
                      aria-label={`Remove ${u.displayName}`}
                      className="hover:text-destructive"
                    >
                      <X size={11} />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
            <div className="relative">
              <Search
                size={13}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                data-ocid="admin_groups.member_search_input"
                placeholder="Search users to add…"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                className="pl-8 h-8 text-sm"
              />
            </div>
            {memberSearch && (
              <ScrollArea className="max-h-36 border rounded-md">
                {filteredUsers.length === 0 ? (
                  <p className="text-sm text-muted-foreground p-3">
                    No users found
                  </p>
                ) : (
                  <ul className="divide-y">
                    {filteredUsers.slice(0, 8).map((u) => (
                      <li key={u.id}>
                        <button
                          type="button"
                          className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-muted/60 transition-colors"
                          onClick={() => {
                            toggleUser(u.id);
                            setMemberSearch("");
                          }}
                          data-ocid="admin_groups.dialog_add_member_button"
                        >
                          <UserPlus
                            size={13}
                            className="text-primary flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium truncate">
                              {u.displayName}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {u.email}
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </ScrollArea>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="admin_groups.create_cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleCreate}
            disabled={createGroup.isPending}
            data-ocid="admin_groups.create_confirm_button"
          >
            {createGroup.isPending ? "Creating…" : "Create Group"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Delete confirmation dialog ──────────────────────────────────────────────

interface DeleteDialogProps {
  group: Group | null;
  onClose: () => void;
}

function DeleteDialog({ group, onClose }: DeleteDialogProps) {
  const deleteGroup = useDeleteGroup();

  async function handleDelete() {
    if (!group) return;
    try {
      await deleteGroup.mutateAsync(group.id);
      toast.success(`Group "${group.name}" deleted`);
      onClose();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to delete group");
    }
  }

  return (
    <Dialog open={!!group} onOpenChange={(v) => !v && onClose()}>
      <DialogContent data-ocid="admin_groups.delete_dialog">
        <DialogHeader>
          <DialogTitle>Delete Group</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-foreground">{group?.name}</span>?
          This action cannot be undone.
        </p>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="admin_groups.delete_cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteGroup.isPending}
            data-ocid="admin_groups.delete_confirm_button"
          >
            {deleteGroup.isPending ? "Deleting…" : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function AdminGroupsPage() {
  const { data: groups = [], isLoading: groupsLoading } = useGroups();
  const { data: allUsers = [], isLoading: usersLoading } = useUsers();
  const [search, setSearch] = useState("");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [showCreate, setShowCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Group | null>(null);

  const isLoading = groupsLoading || usersLoading;

  const filtered = useMemo(
    () =>
      groups.filter(
        (g) =>
          g.name.toLowerCase().includes(search.toLowerCase()) ||
          g.aliasEmail.toLowerCase().includes(search.toLowerCase()),
      ),
    [groups, search],
  );

  function toggleExpand(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div
      className="p-6 max-w-5xl mx-auto space-y-6"
      data-ocid="admin_groups.page"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Group Management
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {isLoading
              ? "Loading…"
              : `${groups.length} group${
                  groups.length !== 1 ? "s" : ""
                } configured`}
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setShowCreate(true)}
          data-ocid="admin_groups.add_button"
          className="gap-2"
        >
          <Plus size={16} />
          New Group
        </Button>
      </div>

      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          data-ocid="admin_groups.search_input"
          placeholder="Search groups…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 max-w-sm"
        />
      </div>

      <div className="grid gap-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
              key={i}
              className="h-24 w-full rounded-xl"
              data-ocid="admin_groups.loading_state"
            />
          ))
        ) : filtered.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="admin_groups.empty_state"
          >
            {search
              ? "No groups match your search."
              : "No groups yet. Create your first group."}
          </div>
        ) : (
          filtered.map((g, i) => {
            const expanded = expandedIds.has(g.id);
            return (
              <Card
                key={g.id}
                className="hover:shadow-md transition-shadow"
                data-ocid={`admin_groups.item.${i + 1}`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground">
                        {g.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {g.description || (
                          <span className="italic">No description</span>
                        )}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="gap-1.5"
                        onClick={() => toggleExpand(g.id)}
                        data-ocid={`admin_groups.manage_members_button.${i + 1}`}
                      >
                        <Users size={14} />
                        Manage Members
                        {expanded ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => setDeleteTarget(g)}
                        data-ocid={`admin_groups.delete_button.${i + 1}`}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Mail size={14} className="text-primary" />
                      <span className="font-mono text-xs">{g.aliasEmail}</span>
                    </div>
                    <Badge variant="secondary" className="gap-1">
                      <Users size={12} />
                      {g.memberIds.length} member
                      {g.memberIds.length !== 1 ? "s" : ""}
                    </Badge>
                  </div>

                  {expanded && <MemberPanel group={g} allUsers={allUsers} />}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      <CreateGroupDialog
        open={showCreate}
        onClose={() => setShowCreate(false)}
        allUsers={allUsers}
      />
      <DeleteDialog
        group={deleteTarget}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
}
