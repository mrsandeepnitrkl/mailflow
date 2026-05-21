import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";
import {
  useDeleteEmail,
  useEmail,
  useEmails,
  useUpdateEmail,
} from "@/hooks/use-email-store";
import { getAvatarColor, getInitials } from "@/lib/utils";
import type { Email } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertOctagon,
  Archive,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Forward,
  Mail,
  MoreVertical,
  Paperclip,
  Reply,
  ReplyAll,
  Star,
  Trash2,
  VolumeX,
} from "lucide-react";
import { useCallback, useState } from "react";

function ThreadItem({
  email,
  isExpanded,
  onToggle,
}: {
  email: Email;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const initials = getInitials(email.fromName || email.fromEmail);
  const avatarBg = getAvatarColor(email.fromEmail);
  const date = new Date(Number(email.createdAt) / 1_000_000).toLocaleString();

  return (
    <div
      className={`rounded-xl border border-border mb-2 overflow-hidden ${
        isExpanded
          ? "shadow-sm"
          : "cursor-pointer hover:bg-muted/30 transition-colors"
      }`}
      data-ocid={`thread.item.${email.id}`}
    >
      {/* Thread item header */}
      <button
        type="button"
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${avatarBg}`}
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-sm text-foreground">
              {email.fromName || email.fromEmail}
            </span>
            <span className="text-xs text-muted-foreground shrink-0">
              {date}
            </span>
          </div>
          {!isExpanded && (
            <p className="text-xs text-muted-foreground truncate">
              {email.bodyText?.slice(0, 100) ?? ""}
            </p>
          )}
        </div>
        <div className="shrink-0">
          {isExpanded ? (
            <ChevronDown size={16} className="text-muted-foreground" />
          ) : (
            <ChevronRight size={16} className="text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded body */}
      {isExpanded && (
        <div className="px-4 pb-4">
          <div className="text-xs text-muted-foreground mb-4">
            To: {email.toEmails.join(", ")}
            {email.ccEmails.length > 0 && (
              <> &bull; Cc: {email.ccEmails.join(", ")}</>
            )}
          </div>
          <div
            className="prose prose-sm max-w-none text-foreground"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: email from own canister
            dangerouslySetInnerHTML={{
              __html: email.bodyHtml || `<p>${email.bodyText}</p>`,
            }}
          />
          {email.attachmentIds.length > 0 && (
            <div className="mt-4 p-3 rounded-lg border border-border bg-muted/20">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground mb-2">
                <Paperclip size={12} /> {email.attachmentIds.length} attachment
                {email.attachmentIds.length > 1 ? "s" : ""}
              </div>
              {email.attachmentIds.map((id) => (
                <div
                  key={id}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground py-0.5"
                >
                  <Paperclip size={11} /> {id}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function EmailDetailPage() {
  const _params = useParams({ strict: false });
  const { folder, emailId } = _params as Record<string, string>;
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const userId = currentUser?.id ?? "";

  const { data: email, isLoading } = useEmail(emailId);
  const updateEmail = useUpdateEmail();
  const deleteEmail = useDeleteEmail();

  // Load all emails in same thread
  const { data: allEmailsData } = useEmails(userId, folder);
  const threadEmails = (allEmailsData?.items ?? [])
    .filter((e) => email && e.threadId === email.threadId)
    .sort((a, b) => Number(a.createdAt) - Number(b.createdAt));

  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set([emailId]),
  );

  const toggleExpand = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const goBack = () =>
    navigate({
      from: "/mail/$folder/$emailId",
      to: "/mail/$folder",
      params: { folder },
    });

  const handleDelete = async () => {
    await deleteEmail.mutateAsync(emailId);
    goBack();
  };

  const handleStar = () => {
    if (!email) return;
    updateEmail.mutate({ ...email, isStarred: !email.isStarred });
  };

  const handleMarkUnread = () => {
    if (!email) return;
    updateEmail.mutate({ ...email, isRead: false });
    goBack();
  };

  if (isLoading) {
    return (
      <div
        className="flex flex-col h-full bg-background"
        data-ocid="email_detail.page"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <Skeleton className="h-8 w-8 rounded" />
          <Skeleton className="h-5 w-48" />
        </div>
        <div className="p-6 space-y-3">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  if (!email) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground"
        data-ocid="email_detail.error_state"
      >
        <Mail size={40} className="opacity-30" />
        <p className="text-sm">Email not found</p>
        <Button
          variant="ghost"
          size="sm"
          onClick={goBack}
          data-ocid="email_detail.back_button"
        >
          <ArrowLeft size={14} className="mr-1" /> Back
        </Button>
      </div>
    );
  }

  const displayEmails = threadEmails.length > 1 ? threadEmails : [email];

  return (
    <div
      className="flex flex-col h-full bg-background"
      data-ocid="email_detail.page"
    >
      {/* Top bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-card border-b border-border shrink-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={goBack}
          data-ocid="email_detail.back_button"
          aria-label="Back"
        >
          <ArrowLeft size={16} />
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-semibold text-base text-foreground truncate">
            {email.subject || "(no subject)"}
          </h1>
        </div>
        {threadEmails.length > 1 && (
          <Badge variant="secondary" data-ocid="email_detail.thread_count">
            {threadEmails.length} messages
          </Badge>
        )}
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            data-ocid="email_detail.reply_button"
            aria-label="Reply"
          >
            <Reply size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            data-ocid="email_detail.reply_all_button"
            aria-label="Reply All"
          >
            <ReplyAll size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            data-ocid="email_detail.forward_button"
            aria-label="Forward"
          >
            <Forward size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleStar}
            data-ocid="email_detail.star_button"
            aria-label={email.isStarred ? "Unstar" : "Star"}
          >
            <Star
              size={16}
              className={
                email.isStarred ? "fill-yellow-400 text-yellow-400" : ""
              }
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleMarkUnread}
            data-ocid="email_detail.mark_unread_button"
            aria-label="Mark unread"
          >
            <Mail size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            data-ocid="email_detail.delete_button"
            aria-label="Delete"
          >
            <Trash2 size={16} className="text-destructive" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                data-ocid="email_detail.more_button"
                aria-label="More actions"
              >
                <MoreVertical size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() =>
                  updateEmail.mutate({ ...email, isMuted: !email.isMuted })
                }
                data-ocid="email_detail.mute_button"
              >
                <VolumeX size={14} className="mr-2" />{" "}
                {email.isMuted ? "Unmute" : "Mute"}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  updateEmail.mutate({ ...email, folderId: "spam" })
                }
                data-ocid="email_detail.spam_button"
              >
                <AlertOctagon size={14} className="mr-2" /> Report spam
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  updateEmail.mutate({ ...email, folderId: "archive" })
                }
                data-ocid="email_detail.archive_button"
              >
                <Archive size={14} className="mr-2" /> Archive
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Thread */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6">
        {displayEmails.map((em) => (
          <ThreadItem
            key={em.id}
            email={em}
            isExpanded={expandedIds.has(em.id)}
            onToggle={() => toggleExpand(em.id)}
          />
        ))}
      </div>
    </div>
  );
}
