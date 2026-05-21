import { r as reactExports, j as jsxRuntimeExports, l as cn, u as useAuth, a as useTheme, d as useActor, H as Input, U as User, J as SquarePen, K as Funnel, L as Bell, M as TreePalm, N as Sparkles, S as Shield, O as Link, G as ChevronRight, B as Button, Q as unwrapResult, R as ue, e as createActor } from "./index-BjqLlHHP.js";
import { c as createContextScope, A as Avatar, a as AvatarFallback } from "./avatar-CW3N3QNb.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { P as Primitive } from "./index-6o4rt6Wd.js";
import { S as Separator } from "./separator-DCN4XlBi.js";
var PROGRESS_NAME = "Progress";
var DEFAULT_MAX = 100;
var [createProgressContext] = createContextScope(PROGRESS_NAME);
var [ProgressProvider, useProgressContext] = createProgressContext(PROGRESS_NAME);
var Progress$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeProgress,
      value: valueProp = null,
      max: maxProp,
      getValueLabel = defaultGetValueLabel,
      ...progressProps
    } = props;
    if ((maxProp || maxProp === 0) && !isValidMaxNumber(maxProp)) {
      console.error(getInvalidMaxError(`${maxProp}`, "Progress"));
    }
    const max = isValidMaxNumber(maxProp) ? maxProp : DEFAULT_MAX;
    if (valueProp !== null && !isValidValueNumber(valueProp, max)) {
      console.error(getInvalidValueError(`${valueProp}`, "Progress"));
    }
    const value = isValidValueNumber(valueProp, max) ? valueProp : null;
    const valueLabel = isNumber(value) ? getValueLabel(value, max) : void 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressProvider, { scope: __scopeProgress, value, max, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "aria-valuemax": max,
        "aria-valuemin": 0,
        "aria-valuenow": isNumber(value) ? value : void 0,
        "aria-valuetext": valueLabel,
        role: "progressbar",
        "data-state": getProgressState(value, max),
        "data-value": value ?? void 0,
        "data-max": max,
        ...progressProps,
        ref: forwardedRef
      }
    ) });
  }
);
Progress$1.displayName = PROGRESS_NAME;
var INDICATOR_NAME = "ProgressIndicator";
var ProgressIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeProgress, ...indicatorProps } = props;
    const context = useProgressContext(INDICATOR_NAME, __scopeProgress);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "data-state": getProgressState(context.value, context.max),
        "data-value": context.value ?? void 0,
        "data-max": context.max,
        ...indicatorProps,
        ref: forwardedRef
      }
    );
  }
);
ProgressIndicator.displayName = INDICATOR_NAME;
function defaultGetValueLabel(value, max) {
  return `${Math.round(value / max * 100)}%`;
}
function getProgressState(value, maxValue) {
  return value == null ? "indeterminate" : value === maxValue ? "complete" : "loading";
}
function isNumber(value) {
  return typeof value === "number";
}
function isValidMaxNumber(max) {
  return isNumber(max) && !isNaN(max) && max > 0;
}
function isValidValueNumber(value, max) {
  return isNumber(value) && !isNaN(value) && value <= max && value >= 0;
}
function getInvalidMaxError(propValue, componentName) {
  return `Invalid prop \`max\` of value \`${propValue}\` supplied to \`${componentName}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${DEFAULT_MAX}\`.`;
}
function getInvalidValueError(propValue, componentName) {
  return `Invalid prop \`value\` of value \`${propValue}\` supplied to \`${componentName}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${DEFAULT_MAX} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var Root = Progress$1;
var Indicator = ProgressIndicator;
function Progress({
  className,
  value,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "progress",
      className: cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Indicator,
        {
          "data-slot": "progress-indicator",
          className: "bg-primary h-full w-full flex-1 transition-all",
          style: { transform: `translateX(-${100 - (value || 0)}%)` }
        }
      )
    }
  );
}
const NAV_ITEMS = [
  { label: "Profile", href: "/settings", icon: User },
  { label: "Signature", href: "/settings/signature", icon: SquarePen },
  { label: "Filters & Rules", href: "/settings/filters", icon: Funnel },
  { label: "Notifications", href: "/settings/notifications", icon: Bell },
  { label: "Vacation Responder", href: "/settings/vacation", icon: TreePalm },
  { label: "AI Features", href: "/settings/ai", icon: Sparkles },
  { label: "Security", href: "/settings/security", icon: Shield }
];
function formatBytes(bytes) {
  const n = Number(bytes);
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
  return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`;
}
function SettingsPage() {
  const { currentUser, refreshUser, sessionToken } = useAuth();
  const { theme, setTheme, themes } = useTheme();
  const { actor } = useActor(createActor);
  const [displayName, setDisplayName] = reactExports.useState(
    (currentUser == null ? void 0 : currentUser.displayName) ?? ""
  );
  const [saving, setSaving] = reactExports.useState(false);
  const storageUsed = Number((currentUser == null ? void 0 : currentUser.storageUsed) ?? 0);
  const storageQuota = Number((currentUser == null ? void 0 : currentUser.storageQuota) ?? 1);
  const storagePercent = Math.min(100, storageUsed / storageQuota * 100);
  async function handleSaveProfile() {
    if (!actor || !currentUser) return;
    setSaving(true);
    try {
      await unwrapResult(
        await actor.updateUser(sessionToken ?? "", {
          ...currentUser,
          displayName
        })
      );
      await refreshUser();
      ue.success("Profile saved");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto p-6 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your account information" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "h-16 w-16 text-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-primary font-bold", children: ((currentUser == null ? void 0 : currentUser.displayName) ?? (currentUser == null ? void 0 : currentUser.email) ?? "U").slice(0, 2).toUpperCase() }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: (currentUser == null ? void 0 : currentUser.displayName) || "No name set" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: currentUser == null ? void 0 : currentUser.email })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "displayName", children: "Display name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "displayName",
            "data-ocid": "settings.profile.display_name_input",
            value: displayName,
            onChange: (e) => setDisplayName(e.target.value),
            placeholder: "Your display name"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Email address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: (currentUser == null ? void 0 : currentUser.email) ?? "",
            readOnly: true,
            className: "opacity-70 cursor-not-allowed",
            "data-ocid": "settings.profile.email_display"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-muted/30 p-4 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Storage" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
          formatBytes((currentUser == null ? void 0 : currentUser.storageUsed) ?? BigInt(0)),
          " /",
          " ",
          formatBytes((currentUser == null ? void 0 : currentUser.storageQuota) ?? BigInt(1073741824))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Progress,
        {
          value: storagePercent,
          className: "h-2",
          "data-ocid": "settings.profile.storage_bar"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        storagePercent.toFixed(1),
        "% used"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Theme" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 sm:grid-cols-5 gap-2", children: themes.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": `settings.theme.${t}`,
          onClick: () => setTheme(t),
          className: `px-3 py-2 rounded-lg border text-xs font-medium capitalize transition-all duration-150 ${theme === t ? "border-primary bg-primary/10 text-primary" : "border-border bg-background hover:bg-muted text-foreground"}`,
          children: t
        },
        t
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: NAV_ITEMS.slice(1).map(({ label, href, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: href,
        className: "flex items-center justify-between px-4 py-3 rounded-xl hover:bg-muted transition-colors duration-150 group",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ChevronRight,
            {
              size: 16,
              className: "text-muted-foreground group-hover:text-foreground transition-colors"
            }
          )
        ]
      },
      href
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: handleSaveProfile,
        disabled: saving,
        "data-ocid": "settings.profile.save_button",
        className: "w-full sm:w-auto",
        children: saving ? "Saving…" : "Save profile"
      }
    )
  ] }) }) });
}
export {
  SettingsPage as default
};
