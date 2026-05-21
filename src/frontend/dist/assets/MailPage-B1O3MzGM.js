import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, P as Presence, f as Primitive, g as useControllableState, h as useComposedRefs, i as composeEventHandlers, k as createContextScope, l as cn, m as useParams, b as useNavigate, u as useAuth, n as useIsMobile, o as useEmails, p as useLabels, q as useUpdateEmail, s as useDeleteEmail, I as Inbox, B as Button, t as Star, T as Tag, C as ChevronDown, v as Trash2, X, w as Clock, x as TriangleAlert, y as Send, z as getInitials, A as getAvatarColor, D as formatRelativeTime, E as Paperclip } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { u as usePrevious } from "./index-B6ajnR4z.js";
import { u as useSize } from "./index-Db0_-YJ2.js";
import { C as Check } from "./check-DofRAny8.js";
import { D as DropdownMenu, a as DropdownMenuTrigger, b as DropdownMenuContent, c as DropdownMenuItem, E as EllipsisVertical } from "./dropdown-menu-DhGC94Pa.js";
import { S as Skeleton } from "./skeleton-Dy-SKbTt.js";
import { R as RefreshCw } from "./refresh-cw-DXd_KRvI.js";
import { A as Archive, R as Reply, a as ReplyAll, F as Forward, V as VolumeX, O as OctagonAlert } from "./volume-x-BEtKxDmD.js";
import { M as Mail } from "./mail-Dcqk9aSc.js";
import "./index-Dqprj0Is.js";
import "./index-gWr8Xr3K.js";
import "./index-BklR-Urf.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z",
      key: "1jhwl8"
    }
  ],
  ["path", { d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10", key: "1qfld7" }]
];
const MailOpen = createLucideIcon("mail-open", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const SquareCheckBig = createLucideIcon("square-check-big", __iconNode);
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
const FOLDER_ICONS = {
  inbox: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { size: 16 }),
  sent: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 }),
  drafts: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16 }),
  spam: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 16 }),
  trash: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }),
  starred: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 16 }),
  important: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 16 }),
  scheduled: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 16 }),
  archive: /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { size: 16 })
};
const FOLDER_EMPTY = {
  inbox: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { size: 48 }), msg: "Your inbox is empty" },
  sent: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 48 }), msg: "No sent messages" },
  drafts: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 48 }), msg: "No drafts saved" },
  spam: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 48 }), msg: "No spam detected" },
  trash: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 48 }), msg: "Trash is empty" },
  starred: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 48 }), msg: "No starred messages" },
  important: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 48 }), msg: "No important messages" },
  scheduled: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 48 }), msg: "No scheduled emails" },
  archive: { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { size: 48 }), msg: "Archive is empty" }
};
const LABEL_COLORS = {
  red: "bg-red-500",
  orange: "bg-orange-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  cyan: "bg-cyan-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  pink: "bg-pink-500"
};
function EmailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 border-b border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-4 h-4 rounded" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-28" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-12" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-64" })
    ] })
  ] });
}
function PreviewPane({
  email,
  folder,
  onClose
}) {
  const updateEmail = useUpdateEmail();
  const deleteEmail = useDeleteEmail();
  const navigate = useNavigate();
  const handleDelete = async () => {
    await deleteEmail.mutateAsync(email.id);
    onClose();
  };
  const handleMarkUnread = () => {
    updateEmail.mutate({ ...email, isRead: false });
  };
  const handleStar = () => {
    updateEmail.mutate({ ...email, isStarred: !email.isStarred });
  };
  const handleForward = () => {
    navigate({
      to: "/mail/$folder/$emailId",
      params: { folder, emailId: email.id }
    });
  };
  const initials = getInitials(email.fromName || email.fromEmail);
  const avatarBg = getAvatarColor(email.fromEmail);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col h-full bg-background",
      "data-ocid": "mail.preview_panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2 border-b border-border bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: onClose,
              "aria-label": "Close preview",
              "data-ocid": "mail.preview.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => navigate({
                to: "/mail/$folder/$emailId",
                params: { folder, emailId: email.id }
              }),
              "data-ocid": "mail.preview.reply_button",
              "aria-label": "Reply",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Reply, { size: 16 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              "aria-label": "Reply All",
              "data-ocid": "mail.preview.reply_all_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReplyAll, { size: 16 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: handleForward,
              "aria-label": "Forward",
              "data-ocid": "mail.preview.forward_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Forward, { size: 16 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: handleStar,
              "aria-label": email.isStarred ? "Unstar" : "Star",
              "data-ocid": "mail.preview.star_button",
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
              "aria-label": "Mark unread",
              "data-ocid": "mail.preview.mark_unread_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 16 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: handleDelete,
              "aria-label": "Delete",
              "data-ocid": "mail.preview.delete_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16, className: "text-destructive" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                "aria-label": "More actions",
                "data-ocid": "mail.preview.more_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(EllipsisVertical, { size: 16 })
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenuContent, { align: "end", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                DropdownMenuItem,
                {
                  onClick: () => updateEmail.mutate({ ...email, isMuted: !email.isMuted }),
                  "data-ocid": "mail.preview.mute_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(VolumeX, { size: 14, className: "mr-2" }),
                    " ",
                    email.isMuted ? "Unmute" : "Mute conversation"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                DropdownMenuItem,
                {
                  onClick: () => updateEmail.mutate({ ...email, folderId: "spam" }),
                  "data-ocid": "mail.preview.spam_button",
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
                  "data-ocid": "mail.preview.archive_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Archive, { size: 14, className: "mr-2" }),
                    " Archive"
                  ]
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground mb-4", children: email.subject || "(no subject)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0 ${avatarBg}`,
                children: initials
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: email.fromName || email.fromEmail }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "<",
                  email.fromEmail,
                  ">"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-0.5", children: [
                "To: ",
                email.toEmails.join(", ")
              ] }),
              email.ccEmails.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                "Cc: ",
                email.ccEmails.join(", ")
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: new Date(Number(email.createdAt) / 1e6).toLocaleString() })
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
          email.attachmentIds.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 p-3 rounded-lg border border-border bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm font-medium text-foreground mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 14 }),
              " ",
              email.attachmentIds.length,
              " attachment",
              email.attachmentIds.length > 1 ? "s" : ""
            ] }),
            email.attachmentIds.map((id) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-2 text-xs text-muted-foreground py-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 12 }),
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
function MailPage() {
  const params = useParams({ strict: false });
  const folder = params.folder ?? "inbox";
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const isMobile = useIsMobile();
  const userId = (currentUser == null ? void 0 : currentUser.id) ?? "";
  const [page, setPage] = reactExports.useState(0);
  const [selectedIds, setSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [selectedEmailId, setSelectedEmailId] = reactExports.useState(null);
  const allEmailsRef = reactExports.useRef([]);
  const { data, isLoading, refetch } = useEmails(userId, folder, {
    page: BigInt(page),
    limit: BigInt(50)
  });
  const { data: labels } = useLabels(userId);
  const updateEmail = useUpdateEmail();
  const deleteEmail = useDeleteEmail();
  const emails = (data == null ? void 0 : data.items) ?? [];
  if (page === 0) {
    allEmailsRef.current = emails;
  } else if (emails.length > 0) {
    const ids = new Set(allEmailsRef.current.map((e) => e.id));
    for (const e of emails) if (!ids.has(e.id)) allEmailsRef.current.push(e);
  }
  const allEmails = allEmailsRef.current;
  const selectedEmail = selectedEmailId ? allEmails.find((e) => e.id === selectedEmailId) ?? null : null;
  const toggleSelect = reactExports.useCallback((id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const selectAll = reactExports.useCallback(() => {
    if (selectedIds.size === allEmails.length) setSelectedIds(/* @__PURE__ */ new Set());
    else setSelectedIds(new Set(allEmails.map((e) => e.id)));
  }, [selectedIds.size, allEmails]);
  const openEmail = reactExports.useCallback(
    (email) => {
      setSelectedEmailId(email.id);
      if (!email.isRead) updateEmail.mutate({ ...email, isRead: true });
      if (!isMobile) return;
      navigate({
        to: "/mail/$folder/$emailId",
        params: { folder, emailId: email.id }
      });
    },
    [isMobile, navigate, folder, updateEmail]
  );
  const handleBulkDelete = async () => {
    for (const id of selectedIds) await deleteEmail.mutateAsync(id);
    setSelectedIds(/* @__PURE__ */ new Set());
    if (selectedEmailId && selectedIds.has(selectedEmailId))
      setSelectedEmailId(null);
  };
  const handleBulkMarkRead = () => {
    for (const id of selectedIds) {
      const em = allEmails.find((e) => e.id === id);
      if (em) updateEmail.mutate({ ...em, isRead: true });
    }
    setSelectedIds(/* @__PURE__ */ new Set());
  };
  const handleBulkStar = () => {
    for (const id of selectedIds) {
      const em = allEmails.find((e) => e.id === id);
      if (em) updateEmail.mutate({ ...em, isStarred: true });
    }
    setSelectedIds(/* @__PURE__ */ new Set());
  };
  const handleBulkMove = (targetFolder) => {
    for (const id of selectedIds) {
      const em = allEmails.find((e) => e.id === id);
      if (em) updateEmail.mutate({ ...em, folderId: targetFolder });
    }
    setSelectedIds(/* @__PURE__ */ new Set());
  };
  const folderLabel = folder.charAt(0).toUpperCase() + folder.slice(1);
  const emptyInfo = FOLDER_EMPTY[folder] ?? {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { size: 48 }),
    msg: "No messages"
  };
  const hasMore = data ? Number(data.total) > allEmails.length : false;
  const labelMap = Object.fromEntries((labels ?? []).map((l) => [l.id, l]));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full overflow-hidden", "data-ocid": "mail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex flex-col border-r border-border bg-background ${selectedEmail && !isMobile ? "w-80 xl:w-96 shrink-0" : "flex-1"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2.5 bg-card border-b border-border shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                checked: allEmails.length > 0 && selectedIds.size === allEmails.length,
                onCheckedChange: selectAll,
                "data-ocid": "mail.select_all_checkbox",
                "aria-label": "Select all"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-foreground", children: [
              FOLDER_ICONS[folder] ?? /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { size: 16 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: folderLabel }),
              allEmails.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs px-1.5 py-0", children: allEmails.length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => {
                  setPage(0);
                  refetch();
                },
                "data-ocid": "mail.refresh_button",
                "aria-label": "Refresh",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 15 })
              }
            )
          ] }),
          selectedIds.size > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-2 bg-primary/10 border-b border-border shrink-0 animate-in slide-in-from-top-1 duration-200", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-primary", children: [
              selectedIds.size,
              " selected"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: handleBulkMarkRead,
                "data-ocid": "mail.bulk.mark_read_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MailOpen, { size: 13, className: "mr-1" }),
                  " Read"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: handleBulkStar,
                "data-ocid": "mail.bulk.star_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 13, className: "mr-1" }),
                  " Star"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DropdownMenu, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  "data-ocid": "mail.bulk.move_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 13, className: "mr-1" }),
                    " Move",
                    " ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12, className: "ml-0.5" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuContent, { children: ["inbox", "archive", "spam", "trash"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(DropdownMenuItem, { onClick: () => handleBulkMove(f), children: f.charAt(0).toUpperCase() + f.slice(1) }, f)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "ghost",
                size: "sm",
                onClick: handleBulkDelete,
                "data-ocid": "mail.bulk.delete_button",
                className: "text-destructive hover:text-destructive",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13, className: "mr-1" }),
                  " Delete"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => setSelectedIds(/* @__PURE__ */ new Set()),
                "aria-label": "Clear selection",
                "data-ocid": "mail.bulk.clear_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto", "data-ocid": "mail.email_list", children: [
            isLoading ? Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(EmailSkeleton, {}, `skeleton-${i}`)) : allEmails.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center h-full gap-4 text-muted-foreground py-16",
                "data-ocid": "mail.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "opacity-30", children: emptyInfo.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: emptyInfo.msg })
                ]
              }
            ) : allEmails.map((email, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmailRow,
              {
                email,
                index: i + 1,
                isSelected: selectedIds.has(email.id),
                isActive: selectedEmailId === email.id,
                folder,
                labelMap,
                onToggleSelect: toggleSelect,
                onOpen: openEmail,
                onStar: (em) => updateEmail.mutate({ ...em, isStarred: !em.isStarred })
              },
              email.id
            )),
            hasMore && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => setPage((p) => p + 1),
                "data-ocid": "mail.load_more_button",
                children: "Load more"
              }
            ) })
          ] })
        ]
      }
    ),
    !isMobile && selectedEmail && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      PreviewPane,
      {
        email: selectedEmail,
        folder,
        onClose: () => setSelectedEmailId(null)
      }
    ) }),
    !isMobile && !selectedEmail && allEmails.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex-1 flex items-center justify-center text-muted-foreground text-sm",
        "data-ocid": "mail.no_selection",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MailOpen, { size: 40, className: "mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Select an email to read" })
        ] })
      }
    )
  ] });
}
function EmailRow({
  email,
  index,
  isSelected,
  isActive,
  folder: _folder,
  labelMap,
  onToggleSelect,
  onOpen,
  onStar
}) {
  var _a;
  const initials = getInitials(email.fromName || email.fromEmail);
  const avatarBg = getAvatarColor(email.fromEmail);
  const ts = formatRelativeTime(Number(email.createdAt) / 1e6);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      tabIndex: 0,
      "data-ocid": `mail.item.${index}`,
      onClick: () => onOpen(email),
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") onOpen(email);
      },
      className: `group relative flex items-center gap-3 px-4 py-3 border-b border-border cursor-pointer select-none transition-colors duration-150 w-full text-left ${isActive ? "bg-primary/10 border-l-2 border-l-primary" : isSelected ? "bg-secondary/60" : !email.isRead ? "bg-card hover:bg-muted/50" : "bg-background hover:bg-muted/30"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `shrink-0 transition-opacity duration-150 ${isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`,
            onClick: (e) => {
              e.stopPropagation();
              onToggleSelect(email.id);
            },
            onKeyDown: (e) => {
              if (e.key === "Enter") {
                e.stopPropagation();
                onToggleSelect(email.id);
              }
            },
            role: "button",
            tabIndex: -1,
            "aria-label": "Select email",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Checkbox,
              {
                checked: isSelected,
                onCheckedChange: () => onToggleSelect(email.id),
                "data-ocid": `mail.checkbox.${index}`
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${avatarBg} ${isSelected ? "opacity-0" : "opacity-100"} group-hover:${isSelected ? "opacity-0" : "opacity-100"} absolute left-10 group-hover:left-10 transition-all duration-150`,
            children: initials
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-sm truncate ${!email.isRead ? "font-semibold text-foreground" : "font-normal text-foreground/80"}`,
                children: email.fromName || email.fromEmail
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: ts })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs truncate flex-1 ${!email.isRead ? "font-semibold text-foreground" : "text-foreground/70"}`,
                children: email.subject || "(no subject)"
              }
            ),
            email.attachmentIds.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 11, className: "shrink-0 text-muted-foreground" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate flex-1", children: ((_a = email.bodyText) == null ? void 0 : _a.slice(0, 80)) ?? "" }),
            email.labels.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 shrink-0", children: email.labels.slice(0, 2).map((lid) => {
              const lbl = labelMap[lid];
              if (!lbl) return null;
              const colorClass = LABEL_COLORS[lbl.color] ?? "bg-primary";
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full text-white ${colorClass}`,
                  children: lbl.name
                },
                lid
              );
            }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `mail.star.${index}`,
            onClick: (e) => {
              e.stopPropagation();
              onStar(email);
            },
            className: `shrink-0 p-1 rounded transition-colors duration-150 hover:text-yellow-400 ${email.isStarred ? "text-yellow-400" : "text-muted-foreground opacity-0 group-hover:opacity-100"}`,
            "aria-label": email.isStarred ? "Unstar" : "Star",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 14, className: email.isStarred ? "fill-current" : "" })
          }
        )
      ]
    }
  );
}
export {
  MailPage as default
};
