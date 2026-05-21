import { r as reactExports, aq as PasswordResetStatus, j as jsxRuntimeExports, B as Button, R as ue, w as Clock, H as Input } from "./index-BjqLlHHP.js";
import { A as Avatar, a as AvatarFallback } from "./avatar-CW3N3QNb.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { C as Card, a as CardContent } from "./card-Capmyccs.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CRsdI-Nn.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { n as usePasswordResetRequests, b as useUsers, o as useResolvePasswordReset, h as useAdminChangeUserPassword } from "./use-admin-store-CO36YJCP.js";
import { C as CircleCheckBig } from "./circle-check-big-B6N3dDSX.js";
import { C as CircleX } from "./circle-x-4cy1MIgk.js";
import { K as Key } from "./key-Bt-Ah4eB.js";
import "./index-6o4rt6Wd.js";
function StatusBadge({ status }) {
  if (status === PasswordResetStatus.Pending)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-yellow-500/20 text-yellow-700 border-yellow-500/30 gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 11 }),
      " Pending"
    ] });
  if (status === PasswordResetStatus.Approved)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-green-500/20 text-green-700 border-green-500/30 gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 11 }),
      " Approved"
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 11 }),
    " Rejected"
  ] });
}
function ApproveDialog({
  request,
  userName,
  onClose
}) {
  const [tempPw, setTempPw] = reactExports.useState("");
  const changePassword = useAdminChangeUserPassword();
  const resolveReset = useResolvePasswordReset();
  const handleApprove = async (e) => {
    e.preventDefault();
    if (!request) return;
    try {
      await changePassword.mutateAsync({
        userId: request.userId,
        tempPassword: tempPw
      });
      await resolveReset.mutateAsync({
        requestId: request.id,
        status: PasswordResetStatus.Approved
      });
      ue.success(
        `Request approved. Temporary password set for ${userName}.`
      );
      onClose();
      setTempPw("");
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Action failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!request, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "approve_reset.dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { children: [
      "Approve Reset — ",
      userName
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleApprove, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "approve-pw", children: "Set Temporary Password" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "approve-pw",
            type: "password",
            value: tempPw,
            onChange: (e) => setTempPw(e.target.value),
            placeholder: "Temporary password for the user",
            required: true,
            "data-ocid": "approve_reset.password_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "User will be required to change this on next login." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "approve_reset.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: changePassword.isPending || resolveReset.isPending,
            "data-ocid": "approve_reset.confirm_button",
            children: changePassword.isPending || resolveReset.isPending ? "Saving…" : "Approve & Set Password"
          }
        )
      ] })
    ] })
  ] }) });
}
function AdminPasswordResetsPage() {
  const { data: requests = [], isLoading } = usePasswordResetRequests();
  const { data: users = [] } = useUsers();
  const resolveReset = useResolvePasswordReset();
  const [approveTarget, setApproveTarget] = reactExports.useState(null);
  const getUserName = (userId) => {
    var _a;
    return ((_a = users.find((u) => u.id === userId)) == null ? void 0 : _a.displayName) ?? userId;
  };
  const getUserEmail = (userId) => {
    var _a;
    return ((_a = users.find((u) => u.id === userId)) == null ? void 0 : _a.email) ?? "";
  };
  const handleReject = async (req) => {
    try {
      await resolveReset.mutateAsync({
        requestId: req.id,
        status: PasswordResetStatus.Rejected
      });
      ue.success("Request rejected.");
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Action failed");
    }
  };
  const pendingCount = requests.filter(
    (r) => r.status === PasswordResetStatus.Pending
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-4xl mx-auto space-y-6",
      "data-ocid": "admin_pw_resets.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Password Reset Requests" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
            pendingCount,
            " pending request",
            pendingCount !== 1 ? "s" : ""
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm py-8 text-center", children: "Loading requests…" }),
          !isLoading && requests.map((req, i) => {
            const name = getUserName(req.userId);
            const email = getUserEmail(req.userId);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Card,
              {
                className: "border-border",
                "data-ocid": `admin_pw_resets.item.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "h-10 w-10 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary", children: name.split(" ").map((n) => n[0]).join("") }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono", children: email }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: req.status })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: req.requestNote }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: new Date(
                      Number(req.requestedAt) / 1e6
                    ).toLocaleString() })
                  ] }),
                  req.status === PasswordResetStatus.Pending && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        size: "sm",
                        variant: "outline",
                        className: "gap-1.5 text-green-700 border-green-500/40 hover:bg-green-500/10",
                        onClick: () => setApproveTarget(req),
                        "data-ocid": `admin_pw_resets.approve_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 14 }),
                          " Approve"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        size: "sm",
                        variant: "outline",
                        className: "gap-1.5 text-destructive border-destructive/40 hover:bg-destructive/10",
                        onClick: () => handleReject(req),
                        disabled: resolveReset.isPending,
                        "data-ocid": `admin_pw_resets.reject_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 14 }),
                          " Reject"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        type: "button",
                        size: "sm",
                        variant: "ghost",
                        className: "gap-1.5",
                        onClick: () => setApproveTarget(req),
                        "data-ocid": `admin_pw_resets.manual_reset_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { size: 14 }),
                          " Manual Reset"
                        ]
                      }
                    )
                  ] })
                ] }) })
              },
              req.id
            );
          }),
          !isLoading && requests.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-center py-16 text-muted-foreground",
              "data-ocid": "admin_pw_resets.empty_state",
              children: "No reset requests."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ApproveDialog,
          {
            request: approveTarget,
            userName: approveTarget ? getUserName(approveTarget.userId) : "",
            onClose: () => setApproveTarget(null)
          }
        )
      ]
    }
  );
}
export {
  AdminPasswordResetsPage as default
};
