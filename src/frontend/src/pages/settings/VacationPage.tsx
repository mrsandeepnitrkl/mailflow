import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { unwrapResult } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { Palmtree } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function VacationPage() {
  const { currentUser, refreshUser, sessionToken } = useAuth();
  const { actor } = useActor(createActor);

  const [enabled, setEnabled] = useState(currentUser?.vacationEnabled ?? false);
  const [subject, setSubject] = useState("Out of office");
  const [body, setBody] = useState(
    currentUser?.vacationMessage ||
      "Thank you for your email. I'm currently out of the office and will respond when I return.",
  );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!actor || !currentUser) return;
    setSaving(true);
    try {
      const fullMessage = subject ? `Subject: ${subject}\n\n${body}` : body;
      await unwrapResult(
        await actor.updateUser(sessionToken ?? "", {
          ...currentUser,
          vacationEnabled: enabled,
          vacationMessage: fullMessage,
        } as import("@/backend").User),
      );
      await refreshUser();
      toast.success("Vacation responder saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
          <Palmtree size={20} className="text-amber-600" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Vacation Responder
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Auto-reply to emails while you're away
          </p>
        </div>
      </div>

      {/* Enable toggle */}
      <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
        <div>
          <p className="font-medium text-foreground">Vacation responder</p>
          <p className="text-sm text-muted-foreground">
            {enabled
              ? "Currently active — auto-replies are being sent"
              : "Currently inactive"}
          </p>
        </div>
        <Switch
          checked={enabled}
          onCheckedChange={setEnabled}
          data-ocid="vacation.enable_toggle"
        />
      </div>

      {/* Status indicator */}
      {enabled && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-sm text-amber-700 dark:text-amber-400">
          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
          Vacation responder is active
        </div>
      )}

      <Separator />

      {/* Message fields */}
      <div className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="vacation-subject">Reply subject</Label>
          <Input
            id="vacation-subject"
            data-ocid="vacation.subject_input"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Out of office: Back on [date]"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="vacation-body">Reply message</Label>
          <Textarea
            id="vacation-body"
            data-ocid="vacation.body_textarea"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={5}
            placeholder="Write your auto-reply message…"
          />
        </div>

        {/* Date range */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="vacation-start">Start date (optional)</Label>
            <Input
              id="vacation-start"
              type="date"
              data-ocid="vacation.start_date_input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="vacation-end">End date (optional)</Label>
            <Input
              id="vacation-end"
              type="date"
              data-ocid="vacation.end_date_input"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate}
            />
          </div>
        </div>

        {/* Preview */}
        <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Preview
          </p>
          <p className="text-sm font-semibold text-foreground">
            {subject || "(no subject)"}
          </p>
          <p className="text-sm text-muted-foreground whitespace-pre-line">
            {body}
          </p>
        </div>
      </div>

      <Button
        onClick={handleSave}
        disabled={saving}
        data-ocid="vacation.save_button"
      >
        {saving ? "Saving…" : "Save responder"}
      </Button>
    </div>
  );
}
