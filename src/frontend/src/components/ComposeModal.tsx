import { createActor } from "@/backend";
import type { UserSuggestion } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { useSendEmail } from "@/hooks/use-email-store";
import { useActor } from "@caffeineai/core-infrastructure";
import { Maximize2, Minimize2, Paperclip, Send, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ── Keyword → suggestion map ─────────────────────────────────────────────────
const SUGGESTION_MAP: Record<string, string[]> = {
  meeting: [
    "I would like to schedule a meeting to discuss this further.",
    "Please confirm your availability for the meeting on the proposed date.",
    "Looking forward to connecting in our upcoming meeting.",
  ],
  invoice: [
    "Please find the invoice attached for your review.",
    "Kindly review the invoice and process payment at your earliest convenience.",
    "Let me know if you have any questions regarding the attached invoice.",
  ],
  "follow up": [
    "I am writing to follow up on our previous conversation.",
    "Just checking in to see if you had a chance to review my earlier message.",
    "I wanted to circle back and see if there are any updates on this.",
  ],
  introduction: [
    "I would like to introduce myself and share how we can help.",
    "Allow me to introduce our team and the services we offer.",
    "It's a pleasure to connect — let me briefly introduce myself.",
  ],
  urgent: [
    "This requires your immediate attention and prompt action.",
    "Please treat this as a high priority matter.",
    "I kindly request you to review this urgently.",
  ],
  thank: [
    "Thank you for your prompt response and assistance.",
    "I appreciate your time and the support you have provided.",
    "Many thanks for your continued help on this matter.",
  ],
};

const DEFAULT_SUGGESTIONS = [
  "Please let me know if you need any further information.",
  "I look forward to hearing from you at your earliest convenience.",
  "Feel free to reach out should you have any questions.",
];

function getContentSuggestions(text: string): string[] {
  const lower = text.toLowerCase();
  for (const [keyword, suggestions] of Object.entries(SUGGESTION_MAP)) {
    if (lower.includes(keyword)) return suggestions.slice(0, 3);
  }
  return DEFAULT_SUGGESTIONS;
}

// ── Types ─────────────────────────────────────────────────────────────────────
interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  replyTo?: { to: string; subject: string };
}

type ActiveSuggestField = "subject" | "body" | null;

// ── Component ─────────────────────────────────────────────────────────────────
export default function ComposeModal({
  isOpen,
  onClose,
  replyTo,
}: ComposeModalProps) {
  const { actor } = useActor(createActor);
  const { currentUser } = useAuth();
  const sendEmailMutation = useSendEmail();

  // Compose state
  const [minimized, setMinimized] = useState(false);
  const [recipients, setRecipients] = useState<string[]>(
    replyTo?.to ? [replyTo.to] : [],
  );
  const [toInput, setToInput] = useState("");
  const [cc, setCc] = useState("");
  const [showCc, setShowCc] = useState(false);
  const [subject, setSubject] = useState(
    replyTo ? `Re: ${replyTo.subject}` : "",
  );
  const [body, setBody] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Recipient autocomplete state
  const [userPool, setUserPool] = useState<UserSuggestion[]>([]);
  const [toSuggestions, setToSuggestions] = useState<UserSuggestion[]>([]);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const toDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Content suggestions state
  const [contentSuggestions, setContentSuggestions] = useState<string[]>([]);
  const [activeSuggestField, setActiveSuggestField] =
    useState<ActiveSuggestField>(null);
  const [showContentSuggestions, setShowContentSuggestions] = useState(false);
  const contentDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pre-load user pool once actor is ready
  useEffect(() => {
    if (!actor) return;
    actor
      .getUsersPublic()
      .then((users) => setUserPool(users))
      .catch(() => {});
  }, [actor]);

  // Recipient search with 300ms debounce
  const handleToInputChange = useCallback(
    (value: string) => {
      setToInput(value);
      if (toDebounceRef.current) clearTimeout(toDebounceRef.current);
      if (!value.trim()) {
        setToSuggestions([]);
        setShowToDropdown(false);
        return;
      }
      toDebounceRef.current = setTimeout(async () => {
        const lower = value.toLowerCase();
        // First filter local pool
        let matches = userPool.filter(
          (u) =>
            u.email.toLowerCase().includes(lower) ||
            u.displayName.toLowerCase().includes(lower),
        );
        // If actor available, also call searchUsers for server-side results
        if (actor && matches.length < 3) {
          try {
            const remote = await actor.searchUsers(value);
            // Merge deduplicated by email
            const seen = new Set(matches.map((m) => m.email));
            for (const r of remote) {
              if (!seen.has(r.email)) {
                matches.push(r);
                seen.add(r.email);
              }
            }
          } catch (_) {
            /* silent */
          }
        }
        setToSuggestions(matches.slice(0, 6));
        setShowToDropdown(matches.length > 0);
      }, 300);
    },
    [actor, userPool],
  );

  const addRecipient = (email: string) => {
    if (!recipients.includes(email)) {
      setRecipients((prev) => [...prev, email]);
    }
    setToInput("");
    setToSuggestions([]);
    setShowToDropdown(false);
  };

  const removeRecipient = (email: string) =>
    setRecipients((prev) => prev.filter((e) => e !== email));

  const handleToKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      (e.key === "Enter" || e.key === "," || e.key === "Tab") &&
      toInput.trim()
    ) {
      e.preventDefault();
      addRecipient(toInput.trim().replace(/,$/, ""));
    } else if (e.key === "Backspace" && !toInput && recipients.length > 0) {
      setRecipients((prev) => prev.slice(0, -1));
    }
  };

  // Content suggestions with 500ms debounce
  const triggerContentSuggestions = useCallback(
    (text: string, field: ActiveSuggestField) => {
      if (contentDebounceRef.current) clearTimeout(contentDebounceRef.current);
      if (!text.trim()) {
        setShowContentSuggestions(false);
        return;
      }
      contentDebounceRef.current = setTimeout(() => {
        const suggestions = getContentSuggestions(text);
        setContentSuggestions(suggestions);
        setActiveSuggestField(field);
        setShowContentSuggestions(true);
      }, 500);
    },
    [],
  );

  const applySuggestion = (text: string) => {
    if (activeSuggestField === "subject") {
      setSubject((prev) => (prev ? `${prev} ${text}` : text));
    } else if (activeSuggestField === "body") {
      setBody((prev) => (prev ? `${prev}\n${text}` : text));
    }
    setShowContentSuggestions(false);
  };

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toDebounceRef.current) clearTimeout(toDebounceRef.current);
      if (contentDebounceRef.current) clearTimeout(contentDebounceRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const handleSend = async () => {
    const toEmails = [
      ...recipients,
      ...(toInput.trim() ? [toInput.trim()] : []),
    ];
    if (!currentUser || toEmails.length === 0 || !subject.trim()) {
      if (!currentUser) toast.error("Not authenticated.");
      else if (toEmails.length === 0) toast.error("Please add a recipient.");
      else toast.error("Please enter a subject.");
      return;
    }
    setSending(true);
    try {
      await sendEmailMutation.mutateAsync({
        id: `email-${Date.now()}`,
        fromEmail: currentUser.email,
        fromName: currentUser.displayName,
        toEmails,
        ccEmails: showCc
          ? cc
              .split(",")
              .map((e) => e.trim())
              .filter(Boolean)
          : [],
        bccEmails: [],
        subject,
        bodyText: body,
        bodyHtml: `<p>${body.replace(/\n/g, "<br/>")}</p>`,
        folderId: "sent",
        attachmentIds: [],
        labels: [],
        isRead: true,
        isStarred: false,
        isImportant: false,
        isMuted: false,
        threadId: "",
        scheduledAt: undefined,
        sentAt: undefined,
        createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      });
      toast.success("Email sent!");
      onClose();
    } catch (e) {
      console.error("Send failed", e);
      toast.error("Failed to send email.");
    } finally {
      setSending(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files)
      setAttachments((prev) => [...prev, ...Array.from(e.target.files!)]);
  };

  const removeAttachment = (i: number) =>
    setAttachments((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end p-4 pointer-events-none"
      data-ocid="compose.dialog"
    >
      <div
        className={`pointer-events-auto bg-card border border-border rounded-2xl shadow-elevated w-full max-w-lg transition-all duration-200 ${
          minimized ? "h-12 overflow-hidden" : ""
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/40 rounded-t-2xl">
          <h3 className="font-semibold text-sm text-foreground">New Message</h3>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMinimized((m) => !m)}
              className="p-1.5 rounded-md hover:bg-muted text-muted-foreground transition-colors"
              aria-label={minimized ? "Expand" : "Minimize"}
            >
              {minimized ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
            </button>
            <button
              type="button"
              onClick={onClose}
              data-ocid="compose.close_button"
              className="p-1.5 rounded-md hover:bg-muted text-muted-foreground transition-colors"
              aria-label="Close compose"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 space-y-2">
          {/* To field with recipient chips + autocomplete */}
          <div className="relative">
            <div className="flex flex-wrap items-center gap-1.5 border-b border-border pb-1.5 min-h-[32px]">
              {recipients.map((email) => (
                <span
                  key={email}
                  className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full border border-primary/20"
                  data-ocid="compose.recipient_chip"
                >
                  {email}
                  <button
                    type="button"
                    onClick={() => removeRecipient(email)}
                    className="hover:text-destructive transition-colors"
                    aria-label={`Remove ${email}`}
                  >
                    <X size={10} />
                  </button>
                </span>
              ))}
              <div className="flex items-center gap-2 flex-1 min-w-[120px]">
                <input
                  type="text"
                  data-ocid="compose.to_input"
                  placeholder={recipients.length === 0 ? "To" : ""}
                  value={toInput}
                  onChange={(e) => handleToInputChange(e.target.value)}
                  onKeyDown={handleToKeyDown}
                  onBlur={() => setTimeout(() => setShowToDropdown(false), 150)}
                  className="flex-1 bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setShowCc((s) => !s)}
                  className="text-xs text-muted-foreground hover:text-foreground shrink-0"
                >
                  Cc
                </button>
              </div>
            </div>

            {/* Recipient autocomplete dropdown */}
            {showToDropdown && toSuggestions.length > 0 && (
              <div
                className="absolute top-full left-0 right-0 z-50 bg-card border border-border rounded-xl shadow-elevated mt-1 overflow-hidden"
                data-ocid="compose.recipient_suggestions"
              >
                {toSuggestions.map((user) => (
                  <button
                    key={user.userId}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      addRecipient(user.email);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 hover:bg-muted/60 transition-colors text-left"
                  >
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-semibold shrink-0">
                      {user.displayName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {user.email}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {showCc && (
            <Input
              type="email"
              placeholder="Cc"
              value={cc}
              onChange={(e) => setCc(e.target.value)}
              className="border-0 border-b border-border rounded-none shadow-none px-0 focus-visible:ring-0 text-sm"
            />
          )}

          {/* Subject with content suggestions */}
          <div className="relative">
            <Input
              type="text"
              data-ocid="compose.subject_input"
              placeholder="Subject"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                triggerContentSuggestions(e.target.value, "subject");
              }}
              onFocus={() =>
                subject && triggerContentSuggestions(subject, "subject")
              }
              className="border-0 border-b border-border rounded-none shadow-none px-0 focus-visible:ring-0 text-sm font-medium"
            />
            {showContentSuggestions &&
              activeSuggestField === "subject" &&
              contentSuggestions.length > 0 && (
                <ContentSuggestionsPanel
                  suggestions={contentSuggestions}
                  onApply={applySuggestion}
                  onDismiss={() => setShowContentSuggestions(false)}
                />
              )}
          </div>

          {/* Body with content suggestions */}
          <div className="relative">
            <Textarea
              data-ocid="compose.body_textarea"
              rows={8}
              placeholder="Write your message…"
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                triggerContentSuggestions(e.target.value, "body");
              }}
              onFocus={() => body && triggerContentSuggestions(body, "body")}
              className="border-0 rounded-none shadow-none px-0 focus-visible:ring-0 text-sm resize-none"
            />
            {showContentSuggestions &&
              activeSuggestField === "body" &&
              contentSuggestions.length > 0 && (
                <ContentSuggestionsPanel
                  suggestions={contentSuggestions}
                  onApply={applySuggestion}
                  onDismiss={() => setShowContentSuggestions(false)}
                />
              )}
          </div>

          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {attachments.map((f, index) => (
                <div
                  key={f.name + String(index)}
                  className="flex items-center gap-1.5 bg-muted rounded-lg px-2.5 py-1 text-xs"
                >
                  <Paperclip size={12} />
                  <span className="max-w-[120px] truncate">{f.name}</span>
                  <button
                    type="button"
                    onClick={() => removeAttachment(index)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <X size={11} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border">
          <div className="flex items-center gap-1">
            <Button
              type="button"
              data-ocid="compose.submit_button"
              onClick={handleSend}
              disabled={sending}
              className="gap-2"
            >
              <Send size={14} />
              {sending ? "Sending…" : "Send"}
            </Button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors"
              aria-label="Attach file"
              data-ocid="compose.upload_button"
            >
              <Paperclip size={16} />
            </button>
            <input
              ref={fileRef}
              type="file"
              multiple
              hidden
              onChange={handleFileChange}
            />
          </div>
          <button
            type="button"
            data-ocid="compose.delete_button"
            onClick={onClose}
            className="p-2 rounded-md hover:bg-muted text-muted-foreground hover:text-destructive transition-colors"
            aria-label="Discard draft"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Content Suggestions Panel ─────────────────────────────────────────────────
function ContentSuggestionsPanel({
  suggestions,
  onApply,
  onDismiss,
}: {
  suggestions: string[];
  onApply: (text: string) => void;
  onDismiss: () => void;
}) {
  return (
    <div
      className="absolute left-0 right-0 z-40 mt-1 bg-card border border-border rounded-xl shadow-elevated overflow-hidden"
      data-ocid="compose.content_suggestions"
    >
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-border bg-muted/30">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          Suggestions
        </span>
        <button
          type="button"
          onClick={onDismiss}
          className="p-0.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Dismiss suggestions"
          data-ocid="compose.suggestions_close_button"
        >
          <X size={11} />
        </button>
      </div>
      <ul className="py-1">
        {suggestions.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => onApply(s)}
              className="w-full text-left px-3 py-2 text-xs text-foreground hover:bg-primary/8 hover:text-primary transition-colors leading-relaxed"
              data-ocid={`compose.suggestion.${i + 1}`}
            >
              {s}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
