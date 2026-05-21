import { c as createLucideIcon, m as useParams, b as useNavigate, u as useAuth, F as useEmail, q as useUpdateEmail, s as useDeleteEmail, o as useEmails, r as reactExports, j as jsxRuntimeExports, B as Button, t as Star, v as Trash2, z as getInitials, A as getAvatarColor, C as ChevronDown, G as ChevronRight, E as Paperclip } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { D as DropdownMenu, a as DropdownMenuTrigger, E as EllipsisVertical, b as DropdownMenuContent, c as DropdownMenuItem } from "./dropdown-menu-DhGC94Pa.js";
import { S as Skeleton } from "./skeleton-Dy-SKbTt.js";
import { M as Mail } from "./mail-Dcqk9aSc.js";
import { R as Reply, a as ReplyAll, F as Forward, V as VolumeX, O as OctagonAlert, A as Archive } from "./volume-x-BEtKxDmD.js";
import "./index-Dqprj0Is.js";
import "./index-Db0_-YJ2.js";
import "./index-gWr8Xr3K.js";
import "./index-BklR-Urf.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function ThreadItem({
  email,
  isExpanded,
  onToggle
}) {
  var _a;
  const initials = getInitials(email.fromName || email.fromEmail);
  const avatarBg = getAvatarColor(email.fromEmail);
  const date = new Date(Number(email.createdAt) / 1e6).toLocaleString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border border-border mb-2 overflow-hidden ${isExpanded ? "shadow-sm" : "cursor-pointer hover:bg-muted/30 transition-colors"}`,
      "data-ocid": `thread.item.${email.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "w-full flex items-center gap-3 px-4 py-3 text-left",
            onClick: onToggle,
            "aria-expanded": isExpanded,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${avatarBg}`,
                  children: initials
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: email.fromName || email.fromEmail }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: date })
                ] }),
                !isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: ((_a = email.bodyText) == null ? void 0 : _a.slice(0, 100)) ?? "" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16, className: "text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16, className: "text-muted-foreground" }) })
            ]
          }
        ),
        isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mb-4", children: [
            "To: ",
            email.toEmails.join(", "),
            email.ccEmails.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              " • Cc: ",
              email.ccEmails.join(", ")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "prose prose-sm max-w-none text-foreground",
              dangerouslySetInnerHTML: {
                __html: email.bodyHtml || `<p>${email.bodyText}</p>`
              }
            }
          ),
          email.attachmentIds.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 p-3 rounded-lg border border-border bg-muted/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs font-medium text-foreground mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 12 }),
              " ",
              email.attachmentIds.length,
              " attachment",
              email.attachmentIds.length > 1 ? "s" : ""
            ] }),
            email.attachmentIds.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-1.5 text-xs text-muted-foreground py-0.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 11 }),
                  " ",
                  id
                ]
              },
              id
            ))
          ] })
        ] })
      ]
    }
  );
}
function EmailDetailPage() {
  const _params = useParams({ strict: false });
  const { folder, emailId } = _params;
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const userId = (currentUser == null ? void 0 : currentUser.id) ?? "";
  const { data: email, isLoading } = useEmail(emailId);
  const updateEmail = useUpdateEmail();
  const deleteEmail = useDeleteEmail();
  const { data: allEmailsData } = useEmails(userId, folder);
  const threadEmails = ((allEmailsData == null ? void 0 : allEmailsData.items) ?? []).filter((e) => email && e.threadId === email.threadId).sort((a, b) => Number(a.createdAt) - Number(b.createdAt));
  const [expandedIds, setExpandedIds] = reactExports.useState(
    /* @__PURE__ */ new Set([emailId])
  );
  const toggleExpand = reactExports.useCallback((id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const goBack = () => navigate({
    from: "/mail/$folder/$emailId",
    to: "/mail/$folder",
    params: { folder }
  });
  const handleDelete = async () => {
    await deleteEmail.mutateAsync(emailId);
    goBack();
  };
  const handleStar = () => {
    if (!email) return;
    updateEmail.mutate({ ...email, isStarred: !email.isStarred });
  };
  const handleMarkUnread = () => {
    if (!email) return;
    updateEmail.mutate({ ...email, isRead: false });
    goBack();
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col h-full bg-background",
        "data-ocid": "email_detail.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 border-b border-border bg-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" })
          ] })
        ]
      }
    );
  }
  if (!email) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-full gap-4 text-muted-foreground",
        "data-ocid": "email_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 40, className: "opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Email not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: goBack,
              "data-ocid": "email_detail.back_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14, className: "mr-1" }),
                " Back"
              ]
            }
          )
        ]
      }
    );
  }
  const displayEmails = threadEmails.length > 1 ? threadEmails : [email];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col h-full bg-background",
      "data-ocid": "email_detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2.5 bg-card border-b border-border shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: goBack,
              "data-ocid": "email_detail.back_button",
              "aria-label": "Back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-semibold text-base text-foreground truncate", children: email.subject || "(no subject)" }) }),
          threadEmails.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", "data-ocid": "email_detail.thread_count", children: [
            threadEmails.length,
            " messages"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "data-ocid": "email_detail.reply_button",
                "aria-label": "Reply",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reply, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "data-ocid": "email_detail.reply_all_button",
                "aria-label": "Reply All",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReplyAll, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "data-ocid": "email_detail.forward_button",
                "aria-label": "Forward",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: handleStar,
                "data-ocid": "email_detail.star_button",
                "aria-label": email.isStarred ? "Unstar" : "Star",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    size: 16,
                    className: email.isStarred ? "fill-yellow-400 text-yellow-400" : ""
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: handleMarkUnread,
                "data-ocid": "email_detail.mark_unread_button",
                "aria-label": "Mark unread",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: handleDelete,
                "data-ocid": "email_detail.delete_button",
                "aria-label": "Delete",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16, className: "text-destructive" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  "data-ocid": "email_detail.more_button",
                  "aria-label": "More actions",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { size: 16 })
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  DropdownMenuItem,
                  {
                    onClick: () => updateEmail.mutate({ ...email, isMuted: !email.isMuted }),
                    "data-ocid": "email_detail.mute_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { size: 14, className: "mr-2" }),
                      " ",
                      email.isMuted ? "Unmute" : "Mute"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  DropdownMenuItem,
                  {
                    onClick: () => updateEmail.mutate({ ...email, folderId: "spam" }),
                    "data-ocid": "email_detail.spam_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(OctagonAlert, { size: 14, className: "mr-2" }),
                      " Report spam"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  DropdownMenuItem,
                  {
                    onClick: () => updateEmail.mutate({ ...email, folderId: "archive" }),
                    "data-ocid": "email_detail.archive_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { size: 14, className: "mr-2" }),
                      " Archive"
                    ]
                  }
                )
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-4 md:p-6", children: displayEmails.map((em) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ThreadItem,
          {
            email: em,
            isExpanded: expandedIds.has(em.id),
            onToggle: () => toggleExpand(em.id)
          },
          em.id
        )) })
      ]
    }
  );
}
export {
  EmailDetailPage as default
};
