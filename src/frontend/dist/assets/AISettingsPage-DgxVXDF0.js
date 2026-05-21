import { c as createLucideIcon, d as useActor, V as useQuery, u as useAuth, W as useQueryClient, Y as useMutation, Z as QueryKeys, Q as unwrapResult, e as createActor, r as reactExports, j as jsxRuntimeExports, N as Sparkles, H as Input, B as Button, R as ue } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { S as Separator } from "./separator-DCN4XlBi.js";
import { S as Switch } from "./switch-CFH2XAKt.js";
import { C as CircleX } from "./circle-x-4cy1MIgk.js";
import { E as EyeOff, a as Eye } from "./eye-CgnfN2uV.js";
import "./index-6o4rt6Wd.js";
import "./index-B6ajnR4z.js";
import "./index-Db0_-YJ2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
function useIsOpenAIConfigured() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.aiSettings(),
    queryFn: async () => {
      if (!actor) return false;
      return actor.isOpenAIConfigured();
    },
    enabled: !!actor && !isFetching,
    staleTime: 6e4
  });
}
function useSetOpenAIApiKey() {
  const { actor } = useActor(createActor);
  const { sessionToken } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (key) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.setOpenAIApiKey(sessionToken ?? "", key));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: QueryKeys.aiSettings() })
  });
}
const AI_FEATURES = [
  {
    id: "replies",
    label: "AI Reply Suggestions",
    desc: "Get smart reply suggestions based on email context"
  },
  {
    id: "summary",
    label: "Email Summarization",
    desc: "Summarize long email threads in one click"
  },
  {
    id: "spam",
    label: "AI Spam Detection",
    desc: "Machine-learning powered spam filtering"
  },
  {
    id: "tagging",
    label: "Auto Tagging",
    desc: "Automatically categorize and tag emails"
  },
  {
    id: "search",
    label: "Smart Search",
    desc: "Natural language search across your mailbox"
  }
];
function AISettingsPage() {
  const { isAdmin } = useAuth();
  const { data: isConfigured } = useIsOpenAIConfigured();
  const setApiKey = useSetOpenAIApiKey();
  const [apiKey, setApiKey2] = reactExports.useState("");
  const [showKey, setShowKey] = reactExports.useState(false);
  const [aiGlobalEnabled, setAiGlobalEnabled] = reactExports.useState(true);
  const [userAI, setUserAI] = reactExports.useState(true);
  const [savingKey, setSavingKey] = reactExports.useState(false);
  async function handleSaveKey() {
    if (!apiKey.trim()) {
      ue.error("Please enter an API key");
      return;
    }
    setSavingKey(true);
    try {
      await setApiKey.mutateAsync(apiKey);
      setApiKey2("");
      ue.success("OpenAI API key saved");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to save API key");
    } finally {
      setSavingKey(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto p-6 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "AI Features" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Configure AI-powered email assistance" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex items-center gap-3 rounded-xl border p-4 ${isConfigured ? "border-green-500/30 bg-green-500/5" : "border-amber-500/30 bg-amber-500/5"}`,
        children: [
          isConfigured ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 20, className: "text-green-600 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 20, className: "text-amber-600 shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground", children: isConfigured ? "OpenAI is configured" : "OpenAI is not configured" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: isConfigured ? "AI features are available for use" : "An admin must set the OpenAI API key to enable AI features" })
          ] })
        ]
      }
    ),
    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "ai.admin_section",
        className: "rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-5",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 16, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Admin Controls" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: "Admin only" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "openai-key", children: "OpenAI API Key" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "openai-key",
                    type: showKey ? "text" : "password",
                    value: apiKey,
                    onChange: (e) => setApiKey2(e.target.value),
                    placeholder: isConfigured ? "••••••••  (key already set — enter new to replace)" : "sk-proj-...",
                    "data-ocid": "ai.api_key_input",
                    className: "pr-10"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowKey((s) => !s),
                    className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground",
                    "aria-label": showKey ? "Hide key" : "Show key",
                    children: showKey ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: handleSaveKey,
                  disabled: savingKey || !apiKey.trim(),
                  "data-ocid": "ai.save_key_button",
                  children: savingKey ? "Saving…" : "Save"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Your key is stored securely in the canister and never exposed to users" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground", children: "Enable AI features globally" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Turn off to disable AI for all users" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: aiGlobalEnabled,
                onCheckedChange: setAiGlobalEnabled,
                "data-ocid": "ai.global_enable_toggle"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "ai.user_section", className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Your AI Preferences" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-xl border border-border bg-card p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground", children: "Enable AI suggestions for me" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Personalized AI assistance in your mailbox" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            checked: userAI,
            onCheckedChange: setUserAI,
            "data-ocid": "ai.user_enable_toggle"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Available AI features" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: AI_FEATURES.map((feat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `ai.feature.${idx + 1}`,
            className: `flex items-center gap-3 p-3 rounded-lg border transition-colors ${userAI && isConfigured ? "border-green-500/30 bg-green-500/5" : "border-border bg-muted/30 opacity-60"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${userAI && isConfigured ? "bg-green-500/15" : "bg-muted"}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Sparkles,
                    {
                      size: 14,
                      className: userAI && isConfigured ? "text-green-600" : "text-muted-foreground"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: feat.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: feat.desc })
              ] }),
              userAI && isConfigured ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16, className: "text-green-600 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                CircleX,
                {
                  size: 16,
                  className: "text-muted-foreground shrink-0"
                }
              )
            ]
          },
          feat.id
        )) })
      ] })
    ] })
  ] });
}
export {
  AISettingsPage as default
};
