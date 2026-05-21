import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import {
  useCreateFilterRule,
  useDeleteFilterRule,
  useFilterRules,
} from "@/hooks/use-filter-rules";
import { FilterActionType, FilterField, FilterOperator } from "@/types";
import type { FilterAction, FilterCondition, FilterRule } from "@/types";
import { ChevronDown, Edit2, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const FIELD_OPTS = Object.values(FilterField);
const OP_OPTS = Object.values(FilterOperator);
const ACTION_OPTS = Object.values(FilterActionType);

const ACTION_LABELS: Record<FilterActionType, string> = {
  [FilterActionType.MoveToFolder]: "Move to folder",
  [FilterActionType.AddLabel]: "Add label",
  [FilterActionType.MarkRead]: "Mark as read",
  [FilterActionType.StarEmail]: "Star email",
  [FilterActionType.DeleteEmail]: "Delete email",
};

const NEEDS_VALUE: FilterActionType[] = [
  FilterActionType.MoveToFolder,
  FilterActionType.AddLabel,
];

interface DraftRule {
  id: string;
  name: string;
  conditions: FilterCondition[];
  actions: FilterAction[];
  isEnabled: boolean;
}

function emptyDraft(_userId: string): DraftRule {
  return {
    id: crypto.randomUUID(),
    name: "",
    conditions: [
      { field: FilterField.From, operator: FilterOperator.Contains, value: "" },
    ],
    actions: [{ actionType: FilterActionType.MoveToFolder, value: "" }],
    isEnabled: true,
  };
}

export default function FiltersPage() {
  const { currentUser } = useAuth();
  const { data: rules = [], isLoading } = useFilterRules(currentUser?.id ?? "");
  const createRule = useCreateFilterRule();
  const deleteRule = useDeleteFilterRule();

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DraftRule>(
    emptyDraft(currentUser?.id ?? ""),
  );
  const [editingId, setEditingId] = useState<string | null>(null);

  function openCreate() {
    setDraft(emptyDraft(currentUser?.id ?? ""));
    setEditingId(null);
    setOpen(true);
  }

  function openEdit(rule: FilterRule) {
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
          value: "",
        },
      ],
    }));
  }

  function removeCondition(i: number) {
    setDraft((d) => ({
      ...d,
      conditions: d.conditions.filter((_, idx) => idx !== i),
    }));
  }

  function setCondition(i: number, patch: Partial<FilterCondition>) {
    setDraft((d) => ({
      ...d,
      conditions: d.conditions.map((c, idx) =>
        idx === i ? { ...c, ...patch } : c,
      ),
    }));
  }

  function addAction() {
    setDraft((d) => ({
      ...d,
      actions: [
        ...d.actions,
        { actionType: FilterActionType.MoveToFolder, value: "" },
      ],
    }));
  }

  function removeAction(i: number) {
    setDraft((d) => ({
      ...d,
      actions: d.actions.filter((_, idx) => idx !== i),
    }));
  }

  function setAction(i: number, patch: Partial<FilterAction>) {
    setDraft((d) => ({
      ...d,
      actions: d.actions.map((a, idx) => (idx === i ? { ...a, ...patch } : a)),
    }));
  }

  async function handleSave() {
    if (!draft.name.trim()) {
      toast.error("Rule name is required");
      return;
    }
    const rule: FilterRule = {
      id: editingId ?? draft.id,
      userId: currentUser?.id ?? "",
      name: draft.name,
      conditions: draft.conditions,
      actions: draft.actions,
      isEnabled: draft.isEnabled,
    };
    try {
      await createRule.mutateAsync(rule);
      toast.success(editingId ? "Rule updated" : "Rule created");
      setOpen(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save rule");
    }
  }

  async function handleDelete(ruleId: string) {
    try {
      await deleteRule.mutateAsync(ruleId);
      toast.success("Rule deleted");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to delete");
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Filters &amp; Rules
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Automate actions on incoming emails
          </p>
        </div>
        <Button onClick={openCreate} data-ocid="filters.create_button">
          <Plus size={16} className="mr-2" /> New rule
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : rules.length === 0 ? (
        <div
          data-ocid="filters.empty_state"
          className="flex flex-col items-center justify-center py-16 text-center gap-3 rounded-2xl border border-dashed border-border"
        >
          <Filter className="w-10 h-10 text-muted-foreground" />
          <p className="font-medium text-foreground">No filter rules yet</p>
          <p className="text-sm text-muted-foreground">
            Create rules to automatically organize your inbox
          </p>
          <Button onClick={openCreate} variant="outline" size="sm">
            Create first rule
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {rules.map((rule, idx) => (
            <div
              key={rule.id}
              data-ocid={`filters.item.${idx + 1}`}
              className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:shadow-sm transition-shadow"
            >
              <Switch
                checked={rule.isEnabled}
                data-ocid={`filters.toggle.${idx + 1}`}
                onCheckedChange={() => {
                  createRule.mutate({ ...rule, isEnabled: !rule.isEnabled });
                }}
                className="mt-0.5 shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-1">
                <p className="font-medium text-foreground truncate">
                  {rule.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  If{" "}
                  {rule.conditions
                    .map(
                      (c) =>
                        `${c.field} ${c.operator.toLowerCase()} "${c.value}"`,
                    )
                    .join(" AND ")}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {rule.actions.map((a, ai) => (
                    <Badge
                      key={`action-${ai}`}
                      variant="secondary"
                      className="text-xs"
                    >
                      {ACTION_LABELS[a.actionType]}
                      {a.value ? `: ${a.value}` : ""}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  data-ocid={`filters.edit_button.${idx + 1}`}
                  onClick={() => openEdit(rule)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  aria-label="Edit rule"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  data-ocid={`filters.delete_button.${idx + 1}`}
                  onClick={() => handleDelete(rule.id)}
                  className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                  aria-label="Delete rule"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="max-w-lg max-h-[90vh] overflow-y-auto"
          data-ocid="filters.dialog"
        >
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit rule" : "Create filter rule"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-2">
            <div className="space-y-1.5">
              <Label>Rule name</Label>
              <Input
                data-ocid="filters.rule_name_input"
                value={draft.name}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, name: e.target.value }))
                }
                placeholder="e.g. Move newsletters to Promotions"
              />
            </div>

            {/* Conditions */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Conditions (AND logic)</Label>
                <button
                  type="button"
                  onClick={addCondition}
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                  data-ocid="filters.add_condition_button"
                >
                  <Plus size={12} /> Add condition
                </button>
              </div>
              {draft.conditions.map((cond, i) => (
                <div key={`cond-${i}`} className="flex gap-2 items-center">
                  <Select
                    value={cond.field}
                    onValueChange={(v) =>
                      setCondition(i, { field: v as FilterField })
                    }
                  >
                    <SelectTrigger
                      className="w-28"
                      data-ocid={`filters.condition_field.${i + 1}`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FIELD_OPTS.map((f) => (
                        <SelectItem key={f} value={f}>
                          {f}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={cond.operator}
                    onValueChange={(v) =>
                      setCondition(i, { operator: v as FilterOperator })
                    }
                  >
                    <SelectTrigger
                      className="w-32"
                      data-ocid={`filters.condition_op.${i + 1}`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {OP_OPTS.map((o) => (
                        <SelectItem key={o} value={o}>
                          {o}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    className="flex-1"
                    data-ocid={`filters.condition_value.${i + 1}`}
                    value={cond.value}
                    onChange={(e) => setCondition(i, { value: e.target.value })}
                    placeholder="Value"
                  />
                  {draft.conditions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCondition(i)}
                      className="p-1.5 rounded hover:text-destructive transition-colors shrink-0"
                      aria-label="Remove condition"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Actions</Label>
                <button
                  type="button"
                  onClick={addAction}
                  className="text-xs text-primary hover:underline flex items-center gap-1"
                  data-ocid="filters.add_action_button"
                >
                  <Plus size={12} /> Add action
                </button>
              </div>
              {draft.actions.map((action, i) => (
                <div key={`action2-${i}`} className="flex gap-2 items-center">
                  <Select
                    value={action.actionType}
                    onValueChange={(v) =>
                      setAction(i, { actionType: v as FilterActionType })
                    }
                  >
                    <SelectTrigger
                      className="flex-1"
                      data-ocid={`filters.action_type.${i + 1}`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ACTION_OPTS.map((a) => (
                        <SelectItem key={a} value={a}>
                          {ACTION_LABELS[a]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {NEEDS_VALUE.includes(action.actionType) && (
                    <Input
                      className="flex-1"
                      data-ocid={`filters.action_value.${i + 1}`}
                      value={action.value}
                      onChange={(e) => setAction(i, { value: e.target.value })}
                      placeholder={
                        action.actionType === FilterActionType.MoveToFolder
                          ? "Folder name"
                          : "Label name"
                      }
                    />
                  )}
                  {draft.actions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeAction(i)}
                      className="p-1.5 rounded hover:text-destructive transition-colors shrink-0"
                      aria-label="Remove action"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Switch
                checked={draft.isEnabled}
                onCheckedChange={(v) =>
                  setDraft((d) => ({ ...d, isEnabled: v }))
                }
                data-ocid="filters.rule_enabled_toggle"
              />
              <Label>Enable this rule immediately</Label>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="filters.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={createRule.isPending}
              data-ocid="filters.save_button"
            >
              {createRule.isPending ? "Saving…" : "Save rule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Filter(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Filter"
      {...props}
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}
