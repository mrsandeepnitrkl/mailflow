import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useLabels } from "@/hooks/use-email-store";
import { QueryKeys } from "@/lib/query-keys";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Check, Pencil, Plus, Tag, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const COLOR_SWATCHES = [
  { id: "red", bg: "bg-red-500", label: "Red" },
  { id: "orange", bg: "bg-orange-500", label: "Orange" },
  { id: "yellow", bg: "bg-yellow-500", label: "Yellow" },
  { id: "green", bg: "bg-green-500", label: "Green" },
  { id: "cyan", bg: "bg-cyan-500", label: "Cyan" },
  { id: "blue", bg: "bg-blue-500", label: "Blue" },
  { id: "purple", bg: "bg-purple-500", label: "Purple" },
  { id: "pink", bg: "bg-pink-500", label: "Pink" },
];

interface LabelManagerProps {
  trigger?: React.ReactNode;
}

export function LabelManager({ trigger }: LabelManagerProps) {
  const { currentUser } = useAuth();
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  const userId = currentUser?.id ?? "";
  const { data: labels = [] } = useLabels(userId);

  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("blue");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editColor, setEditColor] = useState("blue");
  const [isCreating, setIsCreating] = useState(false);

  const invalidate = () =>
    qc.invalidateQueries({ queryKey: QueryKeys.labels(userId) });

  const handleCreate = async () => {
    if (!newName.trim() || !actor) return;
    setIsCreating(true);
    try {
      await actor.createLabel({
        id: crypto.randomUUID(),
        userId,
        name: newName.trim(),
        color: newColor,
      });
      setNewName("");
      setNewColor("blue");
      invalidate();
      toast.success(`Label "${newName.trim()}" created`);
    } catch {
      toast.error("Failed to create label");
    } finally {
      setIsCreating(false);
    }
  };

  const startEdit = (label: { id: string; name: string; color: string }) => {
    setEditingId(label.id);
    setEditName(label.name);
    setEditColor(label.color);
  };

  const handleSaveEdit = async () => {
    if (!editingId || !actor) return;
    const lbl = labels.find((l) => l.id === editingId);
    if (!lbl) return;
    try {
      await actor.deleteLabel(lbl.id);
      await actor.createLabel({
        id: crypto.randomUUID(),
        userId: lbl.userId,
        name: editName.trim(),
        color: editColor,
      });
      invalidate();
      setEditingId(null);
      toast.success("Label updated");
    } catch {
      toast.error("Failed to update label");
    }
  };

  const handleDelete = async (id: string) => {
    if (!actor) return;
    try {
      await actor.deleteLabel(id);
      invalidate();
      toast.success("Label deleted");
    } catch {
      toast.error("Failed to delete label");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button
            variant="ghost"
            size="sm"
            data-ocid="labels.open_modal_button"
          >
            <Tag size={14} className="mr-1.5" /> Manage Labels
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-md" data-ocid="labels.dialog">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Tag size={18} /> Manage Labels
          </DialogTitle>
        </DialogHeader>

        {/* Existing labels */}
        <div
          className="space-y-1.5 max-h-60 overflow-y-auto"
          data-ocid="labels.list"
        >
          {labels.length === 0 ? (
            <p
              className="text-sm text-muted-foreground text-center py-4"
              data-ocid="labels.empty_state"
            >
              No labels yet
            </p>
          ) : (
            labels.map((label, i) => {
              const swatch = COLOR_SWATCHES.find((s) => s.id === label.color);
              return (
                <div
                  key={label.id}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/40 transition-colors"
                  data-ocid={`labels.item.${i + 1}`}
                >
                  {editingId === label.id ? (
                    <>
                      <div
                        className={`w-3.5 h-3.5 rounded-full shrink-0 ${COLOR_SWATCHES.find((s) => s.id === editColor)?.bg ?? "bg-blue-500"}`}
                      />
                      <Input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-7 text-xs flex-1 min-w-0"
                        data-ocid="labels.edit_name_input"
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSaveEdit();
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        autoFocus
                      />
                      <div className="flex gap-1 shrink-0">
                        {COLOR_SWATCHES.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setEditColor(s.id)}
                            className={`w-4 h-4 rounded-full ${s.bg} border-2 transition-all ${
                              editColor === s.id
                                ? "border-foreground scale-110"
                                : "border-transparent"
                            }`}
                            aria-label={s.label}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        className="text-primary hover:text-primary/80 p-1"
                        onClick={handleSaveEdit}
                        aria-label="Save"
                        data-ocid="labels.save_button"
                      >
                        <Check size={14} />
                      </button>
                    </>
                  ) : (
                    <>
                      <div
                        className={`w-3.5 h-3.5 rounded-full shrink-0 ${swatch?.bg ?? "bg-blue-500"}`}
                      />
                      <span className="text-sm text-foreground flex-1 min-w-0 truncate">
                        {label.name}
                      </span>
                      <button
                        type="button"
                        className="text-muted-foreground hover:text-foreground p-1 rounded"
                        onClick={() => startEdit(label)}
                        aria-label="Edit label"
                        data-ocid={`labels.edit_button.${i + 1}`}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        className="text-muted-foreground hover:text-destructive p-1 rounded"
                        onClick={() => handleDelete(label.id)}
                        aria-label="Delete label"
                        data-ocid={`labels.delete_button.${i + 1}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Create new label */}
        <div className="border-t border-border pt-3 space-y-3">
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Create Label
          </Label>
          <div className="flex items-center gap-2">
            <Input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Label name"
              className="flex-1 h-8 text-sm"
              data-ocid="labels.create_name_input"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleCreate();
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground shrink-0">
              Color:
            </span>
            <div className="flex gap-2 flex-wrap">
              {COLOR_SWATCHES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`w-6 h-6 rounded-full ${s.bg} border-2 transition-all hover:scale-110 ${
                    newColor === s.id
                      ? "border-foreground scale-110 ring-2 ring-ring"
                      : "border-transparent"
                  }`}
                  onClick={() => setNewColor(s.id)}
                  aria-label={s.label}
                  data-ocid={`labels.color_swatch.${s.id}`}
                />
              ))}
            </div>
          </div>
          <Button
            onClick={handleCreate}
            disabled={!newName.trim() || isCreating}
            size="sm"
            className="w-full"
            data-ocid="labels.create_button"
          >
            <Plus size={14} className="mr-1.5" />
            {isCreating ? "Creating…" : "Create Label"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
