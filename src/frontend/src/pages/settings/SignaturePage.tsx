import { createActor } from "@/backend";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import { unwrapResult } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useState } from "react";
import { toast } from "sonner";

const TOOLBAR_ACTIONS = [
  { label: "B", title: "Bold", cmd: "bold" },
  { label: "I", title: "Italic", cmd: "italic" },
  { label: "U", title: "Underline", cmd: "underline" },
  { label: "S", title: "Strikethrough", cmd: "strikeThrough" },
  { label: "H1", title: "Heading 1", cmd: "formatBlock", value: "h2" },
  { label: "P", title: "Paragraph", cmd: "formatBlock", value: "p" },
];

export default function SignaturePage() {
  const { currentUser, refreshUser, sessionToken } = useAuth();
  const { actor } = useActor(createActor);
  const [signatureEnabled, setSignatureEnabled] = useState(
    !!currentUser?.signature,
  );
  const [saving, setSaving] = useState(false);

  function execCmd(cmd: string, value?: string) {
    document.execCommand(cmd, false, value);
  }

  async function handleSave() {
    if (!actor || !currentUser) return;
    const editor = document.getElementById(
      "sig-editor",
    ) as HTMLDivElement | null;
    const html = editor?.innerHTML ?? "";
    setSaving(true);
    try {
      await unwrapResult(
        await actor.updateUser(sessionToken ?? "", {
          ...currentUser,
          signature: signatureEnabled ? html : "",
        } as import("@/backend").User),
      );
      await refreshUser();
      toast.success("Signature saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save signature");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Email Signature
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Personalize the end of your emails
        </p>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
        <div>
          <p className="font-medium text-foreground">Enable signature</p>
          <p className="text-sm text-muted-foreground">
            Append your signature to all outgoing emails
          </p>
        </div>
        <Switch
          checked={signatureEnabled}
          onCheckedChange={setSignatureEnabled}
          data-ocid="signature.enable_toggle"
        />
      </div>

      {signatureEnabled && (
        <div className="space-y-3">
          <Label>Signature editor</Label>
          {/* Toolbar */}
          <div className="flex flex-wrap gap-1 p-2 border border-border rounded-t-xl bg-muted/40">
            {TOOLBAR_ACTIONS.map(({ label, title, cmd, value }) => (
              <button
                key={title}
                type="button"
                title={title}
                onMouseDown={(e) => {
                  e.preventDefault();
                  execCmd(cmd, value);
                }}
                className="px-2.5 py-1 text-xs font-semibold rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors duration-150 border border-transparent hover:border-border"
              >
                {label}
              </button>
            ))}
            <div className="w-px h-5 bg-border mx-1 self-center" />
            <input
              type="color"
              title="Text color"
              onChange={(e) => execCmd("foreColor", e.target.value)}
              className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent p-0"
            />
          </div>
          {/* Editor */}
          <div
            id="sig-editor"
            contentEditable
            suppressContentEditableWarning
            data-ocid="signature.editor"
            className="min-h-[120px] p-4 border border-t-0 border-border rounded-b-xl bg-card text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            ref={(el) => {
              if (el && !el.innerHTML)
                el.innerHTML = currentUser?.signature ?? "";
            }}
          />
        </div>
      )}

      <Separator />

      {/* Preview */}
      {signatureEnabled && (
        <div className="space-y-2">
          <Label>Preview</Label>
          <div className="rounded-xl border border-border bg-muted/30 p-4 text-sm text-foreground">
            <p className="text-muted-foreground text-xs mb-2">
              — Your email content above —
            </p>
            <div
              className="pt-2 border-t border-border"
              dangerouslySetInnerHTML={{
                __html:
                  currentUser?.signature ||
                  "<em>Your signature will appear here</em>",
              }}
            />
          </div>
        </div>
      )}

      <Button
        onClick={handleSave}
        disabled={saving}
        data-ocid="signature.save_button"
      >
        {saving ? "Saving…" : "Save signature"}
      </Button>
    </div>
  );
}
