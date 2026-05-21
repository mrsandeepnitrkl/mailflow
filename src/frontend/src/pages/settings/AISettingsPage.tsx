import { createActor } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import {
  useIsOpenAIConfigured,
  useSetOpenAIApiKey,
} from "@/hooks/use-ai-settings";
import { unwrapResult } from "@/lib/backend";
import { CheckCircle2, Eye, EyeOff, Sparkles, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const AI_FEATURES = [
  {
    id: "replies",
    label: "AI Reply Suggestions",
    desc: "Get smart reply suggestions based on email context",
  },
  {
    id: "summary",
    label: "Email Summarization",
    desc: "Summarize long email threads in one click",
  },
  {
    id: "spam",
    label: "AI Spam Detection",
    desc: "Machine-learning powered spam filtering",
  },
  {
    id: "tagging",
    label: "Auto Tagging",
    desc: "Automatically categorize and tag emails",
  },
  {
    id: "search",
    label: "Smart Search",
    desc: "Natural language search across your mailbox",
  },
];

export default function AISettingsPage() {
  const { isAdmin } = useAuth();
  const { data: isConfigured } = useIsOpenAIConfigured();
  const setApiKey = useSetOpenAIApiKey();

  const [apiKey, setApiKey2] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [aiGlobalEnabled, setAiGlobalEnabled] = useState(true);
  const [userAI, setUserAI] = useState(true);
  const [savingKey, setSavingKey] = useState(false);

  async function handleSaveKey() {
    if (!apiKey.trim()) {
      toast.error("Please enter an API key");
      return;
    }
    setSavingKey(true);
    try {
      await setApiKey.mutateAsync(apiKey);
      setApiKey2("");
      toast.success("OpenAI API key saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save API key");
    } finally {
      setSavingKey(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          AI Features
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Configure AI-powered email assistance
        </p>
      </div>

      {/* Status banner */}
      <div
        className={`flex items-center gap-3 rounded-xl border p-4 ${
          isConfigured
            ? "border-green-500/30 bg-green-500/5"
            : "border-amber-500/30 bg-amber-500/5"
        }`}
      >
        {isConfigured ? (
          <CheckCircle2 size={20} className="text-green-600 shrink-0" />
        ) : (
          <XCircle size={20} className="text-amber-600 shrink-0" />
        )}
        <div>
          <p className="font-medium text-sm text-foreground">
            {isConfigured ? "OpenAI is configured" : "OpenAI is not configured"}
          </p>
          <p className="text-xs text-muted-foreground">
            {isConfigured
              ? "AI features are available for use"
              : "An admin must set the OpenAI API key to enable AI features"}
          </p>
        </div>
      </div>

      {/* Admin section */}
      {isAdmin && (
        <div
          data-ocid="ai.admin_section"
          className="rounded-xl border border-primary/20 bg-primary/5 p-5 space-y-5"
        >
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-primary" />
            <h2 className="font-semibold text-foreground">Admin Controls</h2>
            <Badge variant="outline" className="text-xs">
              Admin only
            </Badge>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="openai-key">OpenAI API Key</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  id="openai-key"
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(e) => setApiKey2(e.target.value)}
                  placeholder={
                    isConfigured
                      ? "••••••••  (key already set — enter new to replace)"
                      : "sk-proj-..."
                  }
                  data-ocid="ai.api_key_input"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showKey ? "Hide key" : "Show key"}
                >
                  {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <Button
                onClick={handleSaveKey}
                disabled={savingKey || !apiKey.trim()}
                data-ocid="ai.save_key_button"
              >
                {savingKey ? "Saving…" : "Save"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Your key is stored securely in the canister and never exposed to
              users
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm text-foreground">
                Enable AI features globally
              </p>
              <p className="text-xs text-muted-foreground">
                Turn off to disable AI for all users
              </p>
            </div>
            <Switch
              checked={aiGlobalEnabled}
              onCheckedChange={setAiGlobalEnabled}
              data-ocid="ai.global_enable_toggle"
            />
          </div>
        </div>
      )}

      <Separator />

      {/* User section */}
      <div data-ocid="ai.user_section" className="space-y-5">
        <h2 className="font-semibold text-foreground">Your AI Preferences</h2>

        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <p className="font-medium text-sm text-foreground">
              Enable AI suggestions for me
            </p>
            <p className="text-xs text-muted-foreground">
              Personalized AI assistance in your mailbox
            </p>
          </div>
          <Switch
            checked={userAI}
            onCheckedChange={setUserAI}
            data-ocid="ai.user_enable_toggle"
          />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-foreground">
            Available AI features
          </p>
          <div className="space-y-2">
            {AI_FEATURES.map((feat, idx) => (
              <div
                key={feat.id}
                data-ocid={`ai.feature.${idx + 1}`}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                  userAI && isConfigured
                    ? "border-green-500/30 bg-green-500/5"
                    : "border-border bg-muted/30 opacity-60"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    userAI && isConfigured ? "bg-green-500/15" : "bg-muted"
                  }`}
                >
                  <Sparkles
                    size={14}
                    className={
                      userAI && isConfigured
                        ? "text-green-600"
                        : "text-muted-foreground"
                    }
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {feat.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{feat.desc}</p>
                </div>
                {userAI && isConfigured ? (
                  <CheckCircle2 size={16} className="text-green-600 shrink-0" />
                ) : (
                  <XCircle
                    size={16}
                    className="text-muted-foreground shrink-0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
