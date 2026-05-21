import { c as createLucideIcon, d as useActor, V as useQuery, W as useQueryClient, Y as useMutation, Q as unwrapResult, e as createActor, Z as QueryKeys, u as useAuth, r as reactExports, j as jsxRuntimeExports, B as Button, v as Trash2, H as Input, _ as FilterActionType, $ as FilterOperator, a0 as FilterField, R as ue } from "./index-BjqLlHHP.js";
import { B as Badge } from "./badge-DJAn78W0.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CRsdI-Nn.js";
import { L as Label } from "./label-CmmfjD9_.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-DZO9bFhS.js";
import { S as Switch } from "./switch-CFH2XAKt.js";
import { P as Plus } from "./plus-DNGHnWrW.js";
import "./index-6o4rt6Wd.js";
import "./index-IXOTxK3N.js";
import "./index-Dqprj0Is.js";
import "./index-Db0_-YJ2.js";
import "./index-gWr8Xr3K.js";
import "./index-B6ajnR4z.js";
import "./check-DofRAny8.js";
import "./chevron-up-jqdQsAij.js";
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
function useFilterRules(userId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QueryKeys.filterRules(userId),
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getFilterRules(userId);
    },
    enabled: !!actor && !isFetching && !!userId
  });
}
function useCreateFilterRule() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (rule) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.createFilterRule(rule));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["filterRules"] })
  });
}
function useDeleteFilterRule() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (ruleId) => {
      if (!actor) throw new Error("Actor not ready");
      return unwrapResult(await actor.deleteFilterRule(ruleId));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["filterRules"] })
  });
}
const FIELD_OPTS = Object.values(FilterField);
const OP_OPTS = Object.values(FilterOperator);
const ACTION_OPTS = Object.values(FilterActionType);
const ACTION_LABELS = {
  [FilterActionType.MoveToFolder]: "Move to folder",
  [FilterActionType.AddLabel]: "Add label",
  [FilterActionType.MarkRead]: "Mark as read",
  [FilterActionType.StarEmail]: "Star email",
  [FilterActionType.DeleteEmail]: "Delete email"
};
const NEEDS_VALUE = [
  FilterActionType.MoveToFolder,
  FilterActionType.AddLabel
];
function emptyDraft(_userId) {
  return {
    id: crypto.randomUUID(),
    name: "",
    conditions: [
      { field: FilterField.From, operator: FilterOperator.Contains, value: "" }
    ],
    actions: [{ actionType: FilterActionType.MoveToFolder, value: "" }],
    isEnabled: true
  };
}
function FiltersPage() {
  const { currentUser } = useAuth();
  const { data: rules = [], isLoading } = useFilterRules((currentUser == null ? void 0 : currentUser.id) ?? "");
  const createRule = useCreateFilterRule();
  const deleteRule = useDeleteFilterRule();
  const [open, setOpen] = reactExports.useState(false);
  const [draft, setDraft] = reactExports.useState(
    emptyDraft((currentUser == null ? void 0 : currentUser.id) ?? "")
  );
  const [editingId, setEditingId] = reactExports.useState(null);
  function openCreate() {
    setDraft(emptyDraft((currentUser == null ? void 0 : currentUser.id) ?? ""));
    setEditingId(null);
    setOpen(true);
  }
  function openEdit(rule) {
    setDraft({ ...rule });
    setEditingId(rule.id);
    setOpen(true);
  }
  function addCondition() {
    setDraft((d) => ({
      ...d,
      conditions: [
        ...d.conditions,
        {
          field: FilterField.From,
          operator: FilterOperator.Contains,
          value: ""
        }
      ]
    }));
  }
  function removeCondition(i) {
    setDraft((d) => ({
      ...d,
      conditions: d.conditions.filter((_, idx) => idx !== i)
    }));
  }
  function setCondition(i, patch) {
    setDraft((d) => ({
      ...d,
      conditions: d.conditions.map(
        (c, idx) => idx === i ? { ...c, ...patch } : c
      )
    }));
  }
  function addAction() {
    setDraft((d) => ({
      ...d,
      actions: [
        ...d.actions,
        { actionType: FilterActionType.MoveToFolder, value: "" }
      ]
    }));
  }
  function removeAction(i) {
    setDraft((d) => ({
      ...d,
      actions: d.actions.filter((_, idx) => idx !== i)
    }));
  }
  function setAction(i, patch) {
    setDraft((d) => ({
      ...d,
      actions: d.actions.map((a, idx) => idx === i ? { ...a, ...patch } : a)
    }));
  }
  async function handleSave() {
    if (!draft.name.trim()) {
      ue.error("Rule name is required");
      return;
    }
    const rule = {
      id: editingId ?? draft.id,
      userId: (currentUser == null ? void 0 : currentUser.id) ?? "",
      name: draft.name,
      conditions: draft.conditions,
      actions: draft.actions,
      isEnabled: draft.isEnabled
    };
    try {
      await createRule.mutateAsync(rule);
      ue.success(editingId ? "Rule updated" : "Rule created");
      setOpen(false);
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to save rule");
    }
  }
  async function handleDelete(ruleId) {
    try {
      await deleteRule.mutateAsync(ruleId);
      ue.success("Rule deleted");
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to delete");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Filters & Rules" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Automate actions on incoming emails" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: openCreate, "data-ocid": "filters.create_button", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "mr-2" }),
        " New rule"
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 rounded-xl bg-muted animate-pulse" }, i)) }) : rules.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "filters.empty_state",
        className: "flex flex-col items-center justify-center py-16 text-center gap-3 rounded-2xl border border-dashed border-border",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Filter, { className: "w-10 h-10 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "No filter rules yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Create rules to automatically organize your inbox" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { onClick: openCreate, variant: "outline", size: "sm", children: "Create first rule" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: rules.map((rule, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `filters.item.${idx + 1}`,
        className: "flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-shadow",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: rule.isEnabled,
              "data-ocid": `filters.toggle.${idx + 1}`,
              onCheckedChange: () => {
                createRule.mutate({ ...rule, isEnabled: !rule.isEnabled });
              },
              className: "mt-0.5 shrink-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground truncate", children: rule.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "If",
              " ",
              rule.conditions.map(
                (c) => `${c.field} ${c.operator.toLowerCase()} "${c.value}"`
              ).join(" AND ")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 pt-1", children: rule.actions.map((a, ai) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "text-xs",
                children: [
                  ACTION_LABELS[a.actionType],
                  a.value ? `: ${a.value}` : ""
                ]
              },
              `action-${ai}`
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `filters.edit_button.${idx + 1}`,
                onClick: () => openEdit(rule),
                className: "p-2 rounded-lg hover:bg-muted transition-colors",
                "aria-label": "Edit rule",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 15 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `filters.delete_button.${idx + 1}`,
                onClick: () => handleDelete(rule.id),
                className: "p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors",
                "aria-label": "Delete rule",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 15 })
              }
            )
          ] })
        ]
      },
      rule.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-lg max-h-[90vh] overflow-y-auto",
        "data-ocid": "filters.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editingId ? "Edit rule" : "Create filter rule" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Rule name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "filters.rule_name_input",
                  value: draft.name,
                  onChange: (e) => setDraft((d) => ({ ...d, name: e.target.value })),
                  placeholder: "e.g. Move newsletters to Promotions"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Conditions (AND logic)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: addCondition,
                    className: "text-xs text-primary hover:underline flex items-center gap-1",
                    "data-ocid": "filters.add_condition_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                      " Add condition"
                    ]
                  }
                )
              ] }),
              draft.conditions.map((cond, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: cond.field,
                    onValueChange: (v) => setCondition(i, { field: v }),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          className: "w-28",
                          "data-ocid": `filters.condition_field.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: FIELD_OPTS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: f, children: f }, f)) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: cond.operator,
                    onValueChange: (v) => setCondition(i, { operator: v }),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          className: "w-32",
                          "data-ocid": `filters.condition_op.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: OP_OPTS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: o, children: o }, o)) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    className: "flex-1",
                    "data-ocid": `filters.condition_value.${i + 1}`,
                    value: cond.value,
                    onChange: (e) => setCondition(i, { value: e.target.value }),
                    placeholder: "Value"
                  }
                ),
                draft.conditions.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeCondition(i),
                    className: "p-1.5 rounded hover:text-destructive transition-colors shrink-0",
                    "aria-label": "Remove condition",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                  }
                )
              ] }, `cond-${i}`))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Actions" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: addAction,
                    className: "text-xs text-primary hover:underline flex items-center gap-1",
                    "data-ocid": "filters.add_action_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                      " Add action"
                    ]
                  }
                )
              ] }),
              draft.actions.map((action, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Select,
                  {
                    value: action.actionType,
                    onValueChange: (v) => setAction(i, { actionType: v }),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        SelectTrigger,
                        {
                          className: "flex-1",
                          "data-ocid": `filters.action_type.${i + 1}`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ACTION_OPTS.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: a, children: ACTION_LABELS[a] }, a)) })
                    ]
                  }
                ),
                NEEDS_VALUE.includes(action.actionType) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    className: "flex-1",
                    "data-ocid": `filters.action_value.${i + 1}`,
                    value: action.value,
                    onChange: (e) => setAction(i, { value: e.target.value }),
                    placeholder: action.actionType === FilterActionType.MoveToFolder ? "Folder name" : "Label name"
                  }
                ),
                draft.actions.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeAction(i),
                    className: "p-1.5 rounded hover:text-destructive transition-colors shrink-0",
                    "aria-label": "Remove action",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
                  }
                )
              ] }, `action2-${i}`))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Switch,
                {
                  checked: draft.isEnabled,
                  onCheckedChange: (v) => setDraft((d) => ({ ...d, isEnabled: v })),
                  "data-ocid": "filters.rule_enabled_toggle"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Enable this rule immediately" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => setOpen(false),
                "data-ocid": "filters.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: handleSave,
                disabled: createRule.isPending,
                "data-ocid": "filters.save_button",
                children: createRule.isPending ? "Saving…" : "Save rule"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
function Filter(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.5,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      role: "img",
      "aria-label": "Filter",
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" })
    }
  );
}
export {
  FiltersPage as default
};
