import { r as reactExports, j as jsxRuntimeExports, B as Button, a6 as Search, H as Input, a5 as Users, C as ChevronDown, v as Trash2, a4 as Textarea, X, R as ue } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Capmyccs.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CRsdI-Nn.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { S as ScrollArea } from "./scroll-area-BRa3dlwQ.js";
import { S as Skeleton } from "./skeleton-Dy-SKbTt.js";
import { i as useGroups, b as useUsers, j as useUpdateGroup, k as useCreateGroup, l as useDeleteGroup } from "./use-admin-store-CO36YJCP.js";
import { P as Plus } from "./plus-DNGHnWrW.js";
import { C as ChevronUp } from "./chevron-up-jqdQsAij.js";
import { M as Mail } from "./mail-Dcqk9aSc.js";
import { a as UserMinus, U as UserPlus } from "./user-plus-C7MMzfSV.js";
import "./index-6o4rt6Wd.js";
import "./index-gWr8Xr3K.js";
import "./index-IXOTxK3N.js";
function MemberPanel({ group, allUsers }) {
  const updateGroup = useUpdateGroup();
  const [addSearch, setAddSearch] = reactExports.useState("");
  const members = reactExports.useMemo(
    () => allUsers.filter((u) => group.memberIds.includes(u.id)),
    [allUsers, group.memberIds]
  );
  const nonMembers = reactExports.useMemo(
    () => allUsers.filter((u) => !group.memberIds.includes(u.id)).filter(
      (u) => !addSearch || u.email.toLowerCase().includes(addSearch.toLowerCase()) || u.displayName.toLowerCase().includes(addSearch.toLowerCase())
    ),
    [allUsers, group.memberIds, addSearch]
  );
  async function removeMember(userId) {
    const updated = {
      ...group,
      memberIds: group.memberIds.filter((id) => id !== userId)
    };
    try {
      await updateGroup.mutateAsync(updated);
      ue.success("Member removed");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to remove member");
    }
  }
  async function addMember(userId) {
    const updated = {
      ...group,
      memberIds: [...group.memberIds, userId]
    };
    try {
      await updateGroup.mutateAsync(updated);
      setAddSearch("");
      ue.success("Member added");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to add member");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 border-t pt-3 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2", children: [
        "Current members (",
        members.length,
        ")"
      ] }),
      members.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic", children: "No members yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "max-h-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1 pr-2", children: members.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-center justify-between gap-2 rounded-md px-2 py-1 bg-muted/50",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: u.displayName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: u.email })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "icon",
                className: "h-7 w-7 text-destructive hover:text-destructive flex-shrink-0",
                onClick: () => removeMember(u.id),
                disabled: updateGroup.isPending,
                "aria-label": `Remove ${u.displayName}`,
                "data-ocid": "admin_groups.remove_member_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { size: 13 })
              }
            )
          ]
        },
        u.id
      )) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2", children: "Add member" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 13,
            className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "admin_groups.add_member_search",
            placeholder: "Search users…",
            value: addSearch,
            onChange: (e) => setAddSearch(e.target.value),
            className: "pl-8 h-8 text-sm"
          }
        )
      ] }),
      addSearch && /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "max-h-36 border rounded-md", children: nonMembers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground p-3", children: "No users found" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y", children: nonMembers.slice(0, 8).map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-muted/60 transition-colors",
          onClick: () => addMember(u.id),
          disabled: updateGroup.isPending,
          "data-ocid": "admin_groups.add_member_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              UserPlus,
              {
                size: 13,
                className: "text-primary flex-shrink-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: u.displayName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: u.email })
            ] })
          ]
        }
      ) }, u.id)) }) })
    ] })
  ] });
}
function CreateGroupDialog({
  open,
  onClose,
  allUsers
}) {
  const createGroup = useCreateGroup();
  const [name, setName] = reactExports.useState("");
  const [aliasEmail, setAliasEmail] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [memberSearch, setMemberSearch] = reactExports.useState("");
  const [selectedIds, setSelectedIds] = reactExports.useState([]);
  const filteredUsers = reactExports.useMemo(
    () => allUsers.filter((u) => !selectedIds.includes(u.id)).filter(
      (u) => !memberSearch || u.email.toLowerCase().includes(memberSearch.toLowerCase()) || u.displayName.toLowerCase().includes(memberSearch.toLowerCase())
    ),
    [allUsers, selectedIds, memberSearch]
  );
  const selectedUsers = reactExports.useMemo(
    () => allUsers.filter((u) => selectedIds.includes(u.id)),
    [allUsers, selectedIds]
  );
  function toggleUser(id) {
    setSelectedIds(
      (prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }
  async function handleCreate() {
    if (!name.trim() || !aliasEmail.trim()) {
      ue.error("Name and alias email are required");
      return;
    }
    const newGroup = {
      id: "",
      name: name.trim(),
      aliasEmail: aliasEmail.trim(),
      description: description.trim(),
      memberIds: selectedIds,
      createdAt: BigInt(Date.now())
    };
    try {
      await createGroup.mutateAsync(newGroup);
      ue.success(`Group "${name}" created`);
      setName("");
      setAliasEmail("");
      setDescription("");
      setSelectedIds([]);
      setMemberSearch("");
      onClose();
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to create group");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-lg",
      "data-ocid": "admin_groups.create_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Create New Group" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "grp-name", children: "Group Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "grp-name",
                "data-ocid": "admin_groups.name_input",
                placeholder: "e.g. Support Team",
                value: name,
                onChange: (e) => setName(e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "grp-alias", children: "Alias Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "grp-alias",
                "data-ocid": "admin_groups.alias_input",
                placeholder: "e.g. support@webmail.in",
                value: aliasEmail,
                onChange: (e) => setAliasEmail(e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "grp-desc", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "grp-desc",
                "data-ocid": "admin_groups.description_input",
                placeholder: "Optional description…",
                rows: 2,
                value: description,
                onChange: (e) => setDescription(e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Initial Members" }),
            selectedUsers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 p-2 border rounded-md bg-muted/30", children: selectedUsers.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "gap-1 pr-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", children: u.displayName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => toggleUser(u.id),
                  "aria-label": `Remove ${u.displayName}`,
                  className: "hover:text-destructive",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11 })
                }
              )
            ] }, u.id)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Search,
                {
                  size: 13,
                  className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "admin_groups.member_search_input",
                  placeholder: "Search users to add…",
                  value: memberSearch,
                  onChange: (e) => setMemberSearch(e.target.value),
                  className: "pl-8 h-8 text-sm"
                }
              )
            ] }),
            memberSearch && /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "max-h-36 border rounded-md", children: filteredUsers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground p-3", children: "No users found" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y", children: filteredUsers.slice(0, 8).map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-muted/60 transition-colors",
                onClick: () => {
                  toggleUser(u.id);
                  setMemberSearch("");
                },
                "data-ocid": "admin_groups.dialog_add_member_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    UserPlus,
                    {
                      size: 13,
                      className: "text-primary flex-shrink-0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: u.displayName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: u.email })
                  ] })
                ]
              }
            ) }, u.id)) }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: onClose,
              "data-ocid": "admin_groups.create_cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              onClick: handleCreate,
              disabled: createGroup.isPending,
              "data-ocid": "admin_groups.create_confirm_button",
              children: createGroup.isPending ? "Creating…" : "Create Group"
            }
          )
        ] })
      ]
    }
  ) });
}
function DeleteDialog({ group, onClose }) {
  const deleteGroup = useDeleteGroup();
  async function handleDelete() {
    if (!group) return;
    try {
      await deleteGroup.mutateAsync(group.id);
      ue.success(`Group "${group.name}" deleted`);
      onClose();
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to delete group");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!group, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "admin_groups.delete_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Delete Group" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
      "Are you sure you want to delete",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: group == null ? void 0 : group.name }),
      "? This action cannot be undone."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "admin_groups.delete_cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "destructive",
          onClick: handleDelete,
          disabled: deleteGroup.isPending,
          "data-ocid": "admin_groups.delete_confirm_button",
          children: deleteGroup.isPending ? "Deleting…" : "Delete"
        }
      )
    ] })
  ] }) });
}
function AdminGroupsPage() {
  const { data: groups = [], isLoading: groupsLoading } = useGroups();
  const { data: allUsers = [], isLoading: usersLoading } = useUsers();
  const [search, setSearch] = reactExports.useState("");
  const [expandedIds, setExpandedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const isLoading = groupsLoading || usersLoading;
  const filtered = reactExports.useMemo(
    () => groups.filter(
      (g) => g.name.toLowerCase().includes(search.toLowerCase()) || g.aliasEmail.toLowerCase().includes(search.toLowerCase())
    ),
    [groups, search]
  );
  function toggleExpand(id) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-5xl mx-auto space-y-6",
      "data-ocid": "admin_groups.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Group Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: isLoading ? "Loading…" : `${groups.length} group${groups.length !== 1 ? "s" : ""} configured` })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: () => setShowCreate(true),
              "data-ocid": "admin_groups.add_button",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
                "New Group"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Search,
            {
              size: 16,
              className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "admin_groups.search_input",
              placeholder: "Search groups…",
              value: search,
              onChange: (e) => setSearch(e.target.value),
              className: "pl-9 max-w-sm"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4", children: isLoading ? Array.from({ length: 3 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Skeleton,
          {
            className: "h-24 w-full rounded-xl",
            "data-ocid": "admin_groups.loading_state"
          },
          i
        )) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-center py-16 text-muted-foreground",
            "data-ocid": "admin_groups.empty_state",
            children: search ? "No groups match your search." : "No groups yet. Create your first group."
          }
        ) : filtered.map((g, i) => {
          const expanded = expandedIds.has(g.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "hover:shadow-md transition-shadow",
              "data-ocid": `admin_groups.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: g.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-1", children: g.description || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: "No description" }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        className: "gap-1.5",
                        onClick: () => toggleExpand(g.id),
                        "data-ocid": `admin_groups.manage_members_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 14 }),
                          "Manage Members",
                          expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "button",
                        variant: "ghost",
                        size: "icon",
                        className: "h-8 w-8 text-destructive hover:text-destructive",
                        onClick: () => setDeleteTarget(g),
                        "data-ocid": `admin_groups.delete_button.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                      }
                    )
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 14, className: "text-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs", children: g.aliasEmail })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 12 }),
                      g.memberIds.length,
                      " member",
                      g.memberIds.length !== 1 ? "s" : ""
                    ] })
                  ] }),
                  expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(MemberPanel, { group: g, allUsers })
                ] })
              ]
            },
            g.id
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CreateGroupDialog,
          {
            open: showCreate,
            onClose: () => setShowCreate(false),
            allUsers
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeleteDialog,
          {
            group: deleteTarget,
            onClose: () => setDeleteTarget(null)
          }
        )
      ]
    }
  );
}
export {
  AdminGroupsPage as default
};
