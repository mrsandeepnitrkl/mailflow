import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, a6 as Search, H as Input, a7 as UserRole, a8 as UserStatus, v as Trash2, R as ue } from "./index-BjqLlHHP.js";
import { A as Avatar, a as AvatarFallback } from "./avatar-CW3N3QNb.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Capmyccs.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CRsdI-Nn.js";
import { D as DropdownMenu, a as DropdownMenuTrigger, E as EllipsisVertical, b as DropdownMenuContent, c as DropdownMenuItem, d as DropdownMenuSeparator } from "./dropdown-menu-DhGC94Pa.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DZO9bFhS.js";
import { b as useUsers, c as useLockUser, d as useUnlockUser, e as useSuspendUser, f as useDeleteUser, g as useAdminCreateUser, h as useAdminChangeUserPassword } from "./use-admin-store-CO36YJCP.js";
import { U as UserPlus, a as UserMinus } from "./user-plus-C7MMzfSV.js";
import { K as Key } from "./key-Bt-Ah4eB.js";
import { L as Lock } from "./lock-CJ28BYD8.js";
import "./index-6o4rt6Wd.js";
import "./index-Dqprj0Is.js";
import "./index-Db0_-YJ2.js";
import "./index-gWr8Xr3K.js";
import "./index-BklR-Urf.js";
import "./index-IXOTxK3N.js";
import "./index-B6ajnR4z.js";
import "./check-DofRAny8.js";
import "./chevron-up-jqdQsAij.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
];
const LockOpen = createLucideIcon("lock-open", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
function StatusBadge({ status }) {
  if (status === UserStatus.Active)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/20 text-green-700 border-green-500/30", children: "Active" });
  if (status === UserStatus.Locked)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", children: "Locked" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: "Suspended" });
}
function StorageBar({ used, quota }) {
  const pct = quota > BigInt(0) ? Math.min(100, Number(used * BigInt(100) / quota)) : 0;
  const gb = (n) => (Number(n) / 1e9).toFixed(1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
      gb(used),
      " / ",
      gb(quota),
      " GB"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-1.5 rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full rounded-full bg-primary",
        style: { width: `${pct}%` }
      }
    ) })
  ] });
}
function CreateUserDialog({
  open,
  onClose
}) {
  const [email, setEmail] = reactExports.useState("");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [tempPassword, setTempPassword] = reactExports.useState("");
  const [role, setRole] = reactExports.useState(UserRole.User);
  const createUser = useAdminCreateUser();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createUser.mutateAsync({ email, displayName, tempPassword, role });
      ue.success(
        `User ${email} created. They must change their password on first login.`
      );
      onClose();
      setEmail("");
      setDisplayName("");
      setTempPassword("");
      setRole(UserRole.User);
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to create user");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "create_user.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Create New User" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cu-email", children: "Email Address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "cu-email",
            type: "email",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            placeholder: "user@mailflow.com",
            required: true,
            "data-ocid": "create_user.email_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cu-name", children: "Display Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "cu-name",
            value: displayName,
            onChange: (e) => setDisplayName(e.target.value),
            placeholder: "Full Name",
            required: true,
            "data-ocid": "create_user.name_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cu-pw", children: "Temporary Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "cu-pw",
            type: "password",
            value: tempPassword,
            onChange: (e) => setTempPassword(e.target.value),
            placeholder: "Set a temporary password",
            required: true,
            "data-ocid": "create_user.password_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: role, onValueChange: (v) => setRole(v), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "create_user.role_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.User, children: "User" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.Admin, children: "Admin" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "create_user.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: createUser.isPending,
            "data-ocid": "create_user.submit_button",
            children: createUser.isPending ? "Creating…" : "Create User"
          }
        )
      ] })
    ] })
  ] }) });
}
function ResetPasswordDialog({
  user,
  onClose
}) {
  const [newPw, setNewPw] = reactExports.useState("");
  const changePassword = useAdminChangeUserPassword();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      await changePassword.mutateAsync({
        userId: user.id,
        tempPassword: newPw
      });
      ue.success(
        `Password reset for ${user.displayName}. They must change it on next login.`
      );
      onClose();
      setNewPw("");
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to reset password"
      );
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!user, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "reset_pw.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { children: [
      "Reset Password — ",
      user == null ? void 0 : user.displayName
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rp-pw", children: "New Temporary Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "rp-pw",
            type: "password",
            value: newPw,
            onChange: (e) => setNewPw(e.target.value),
            placeholder: "New temporary password",
            required: true,
            "data-ocid": "reset_pw.password_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "User will be forced to change this on next login." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "reset_pw.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: changePassword.isPending,
            "data-ocid": "reset_pw.confirm_button",
            children: changePassword.isPending ? "Saving…" : "Reset Password"
          }
        )
      ] })
    ] })
  ] }) });
}
function AdminUsersPage() {
  const [search, setSearch] = reactExports.useState("");
  const [createOpen, setCreateOpen] = reactExports.useState(false);
  const [resetTarget, setResetTarget] = reactExports.useState(null);
  const { data: users = [], isLoading } = useUsers();
  const lockUser = useLockUser();
  const unlockUser = useUnlockUser();
  const suspendUser = useSuspendUser();
  const deleteUser = useDeleteUser();
  const filtered = users.filter(
    (u) => u.displayName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );
  const handleLockToggle = async (u) => {
    try {
      if (u.status === UserStatus.Locked) {
        await unlockUser.mutateAsync(u.id);
        ue.success(`${u.displayName} unlocked`);
      } else {
        await lockUser.mutateAsync(u.id);
        ue.success(`${u.displayName} locked`);
      }
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Action failed");
    }
  };
  const handleSuspend = async (u) => {
    try {
      await suspendUser.mutateAsync(u.id);
      ue.success(`${u.displayName} suspended`);
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Action failed");
    }
  };
  const handleDelete = async (u) => {
    if (!confirm(`Delete ${u.displayName}? This cannot be undone.`)) return;
    try {
      await deleteUser.mutateAsync(u.id);
      ue.success(`${u.displayName} deleted`);
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Action failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-7xl mx-auto space-y-6",
      "data-ocid": "admin_users.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "User Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
              users.length,
              " users registered"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setCreateOpen(true),
              "data-ocid": "admin_users.add_button",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { size: 16 }),
                " Add User"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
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
                "data-ocid": "admin_users.search_input",
                placeholder: "Search users…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overflow-x-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "User" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell", children: "Role" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Status" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell", children: "Storage" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 5,
                  className: "px-4 py-8 text-center text-muted-foreground",
                  children: "Loading users…"
                }
              ) }) : filtered.map((u, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/50 hover:bg-muted/30 transition-colors",
                  "data-ocid": `admin_users.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "h-8 w-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-xs", children: u.displayName.split(" ").map((n) => n[0]).join("") }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: u.displayName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: u.email }),
                        u.mustChangePassword && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-yellow-600", children: "Must change password" })
                      ] })
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground", children: [
                      u.role === UserRole.Admin && /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 14, className: "text-primary" }),
                      u.role
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: u.status }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right hidden lg:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      StorageBar,
                      {
                        used: u.storageUsed,
                        quota: u.storageQuota
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          type: "button",
                          variant: "ghost",
                          size: "icon",
                          className: "h-8 w-8",
                          "data-ocid": `admin_users.actions.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { size: 16 })
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          DropdownMenuItem,
                          {
                            className: "gap-2",
                            onClick: () => setResetTarget(u),
                            "data-ocid": `admin_users.reset_pw.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { size: 14 }),
                              " Reset Password"
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          DropdownMenuItem,
                          {
                            className: "gap-2",
                            onClick: () => handleLockToggle(u),
                            "data-ocid": `admin_users.lock.${i + 1}`,
                            children: u.status === UserStatus.Locked ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(LockOpen, { size: 14 }),
                              " Unlock"
                            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 14 }),
                              " Lock"
                            ] })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          DropdownMenuItem,
                          {
                            className: "gap-2",
                            onClick: () => handleSuspend(u),
                            "data-ocid": `admin_users.suspend.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(UserMinus, { size: 14 }),
                              " Suspend"
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuSeparator, {}),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          DropdownMenuItem,
                          {
                            className: "gap-2 text-destructive focus:text-destructive",
                            onClick: () => handleDelete(u),
                            "data-ocid": `admin_users.delete_button.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 }),
                              " Delete User"
                            ]
                          }
                        )
                      ] })
                    ] }) })
                  ]
                },
                u.id
              )) })
            ] }),
            !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-center py-12 text-muted-foreground",
                "data-ocid": "admin_users.empty_state",
                children: "No users found."
              }
            )
          ] }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CreateUserDialog,
          {
            open: createOpen,
            onClose: () => setCreateOpen(false)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResetPasswordDialog,
          {
            user: resetTarget,
            onClose: () => setResetTarget(null)
          }
        )
      ]
    }
  );
}
export {
  AdminUsersPage as default
};
