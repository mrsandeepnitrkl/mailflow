import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
  useEmails,
  useLabels,
  useUpdateEmail,
} from "@/hooks/use-email-store";
import { useIsMobile } from "@/hooks/use-mobile";
import { formatRelativeTime, getAvatarColor, getInitials } from "@/lib/utils";
import type { Email } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertOctagon,
  AlertTriangle,
  Archive,
  CheckSquare,
  ChevronDown,
  Clock,
  FileText,
  Forward,
  Inbox,
  Mail,
  MailOpen,
  MoreVertical,
  Paperclip,
  RefreshCw,
  Reply,
  ReplyAll,
  Send,
  Star,
  Tag,
  Trash2,
  VolumeX,
  X,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";

const FOLDER_ICONS: Record<string, React.ReactNode> = {
  inbox: <Inbox size={16} />,
  sent: <Send size={16} />,
  drafts: <FileText size={16} />,
  spam: <AlertTriangle size={16} />,
  trash: <Trash2 size={16} />,
  starred: <Star size={16} />,
  important: <CheckSquare size={16} />,
  scheduled: <Clock size={16} />,
  archive: <Archive size={16} />,
};

const FOLDER_EMPTY: Record<string, { icon: React.ReactNode; msg: string }> = {
  inbox: { icon: <Inbox size={48} />, msg: "Your inbox is empty" },
  sent: { icon: <Send size={48} />, msg: "No sent messages" },
  drafts: { icon: <FileText size={48} />, msg: "No drafts saved" },
  spam: { icon: <AlertTriangle size={48} />, msg: "No spam detected" },
  trash: { icon: <Trash2 size={48} />, msg: "Trash is empty" },
  starred: { icon: <Star size={48} />, msg: "No starred messages" },
  important: { icon: <CheckSquare size={48} />, msg: "No important messages" },
  scheduled: { icon: <Clock size={48} />, msg: "No scheduled emails" },
  archive: { icon: <Archive size={48} />, msg: "Archive is empty" },
};

const LABEL_COLORS: Record<string, string> = {
  red: "bg-red-500",
  orange: "bg-orange-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  cyan: "bg-cyan-500",
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  pink: "bg-pink-500",
};

function EmailSkeleton() {
  return (
    <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
      <Skeleton className="w-4 h-4 rounded" />
      <Skeleton className="w-8 h-8 rounded-full" />
      <div className="flex-1 space-y-1.5">
        <div className="flex justify-between">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3 w-12" />
        </div>
        <Skeleton className="h-3 w-48" />
        <Skeleton className="h-3 w-64" />
      </div>
    </div>
  );
}

function PreviewPane({
  email,
  folder,
  onClose,
}: { email: Email; folder: string; onClose: () => void }) {
  const updateEmail = useUpdateEmail();
  const deleteEmail = useDeleteEmail();
  const navigate = useNavigate();

  const handleDelete = async () => {
    await deleteEmail.mutateAsync(email.id);
    onClose();
  };

  const handleMarkUnread = () => {
    updateEmail.mutate({ ...email, isRead: false });
  };

  const handleStar = () => {
    updateEmail.mutate({ ...email, isStarred: !email.isStarred });
  };

  const handleForward = () => {
    navigate({
      to: "/mail/$folder/$emailId",
      params: { folder, emailId: email.id },
    });
  };

  const initials = getInitials(email.fromName || email.fromEmail);
  const avatarBg = getAvatarColor(email.fromEmail);

  return (
    <div
      className="flex flex-col h-full bg-background"
      data-ocid="mail.preview_panel"
    >
      {/* Preview header */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-card">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close preview"
          data-ocid="mail.preview.close_button"
        >
          <X size={16} />
        </Button>
        <div className="flex-1" />
        <Button
          variant="ghost"
          size="icon"
          onClick={() =>
            navigate({
              to: "/mail/$folder/$emailId",
              params: { folder, emailId: email.id },
            })
          }
          data-ocid="mail.preview.reply_button"
          aria-label="Reply"
        >
          <Reply size={16} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Reply All"
          data-ocid="mail.preview.reply_all_button"
        >
          <ReplyAll size={16} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleForward}
          aria-label="Forward"
          data-ocid="mail.preview.forward_button"
        >
          <Forward size={16} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleStar}
          aria-label={email.isStarred ? "Unstar" : "Star"}
          data-ocid="mail.preview.star_button"
        >
          <Star
            size={16}
            className={email.isStarred ? "fill-yellow-400 text-yellow-400" : ""}
          />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleMarkUnread}
          aria-label="Mark unread"
          data-ocid="mail.preview.mark_unread_button"
        >
          <Mail size={16} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          aria-label="Delete"
          data-ocid="mail.preview.delete_button"
        >
          <Trash2 size={16} className="text-destructive" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="More actions"
              data-ocid="mail.preview.more_button"
            >
              <MoreVertical size={16} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() =>
                updateEmail.mutate({ ...email, isMuted: !email.isMuted })
              }
              data-ocid="mail.preview.mute_button"
            >
              <VolumeX size={14} className="mr-2" />{" "}
              {email.isMuted ? "Unmute" : "Mute conversation"}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => updateEmail.mutate({ ...email, folderId: "spam" })}
              data-ocid="mail.preview.spam_button"
            >
              <AlertOctagon size={14} className="mr-2" /> Report spam
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() =>
                updateEmail.mutate({ ...email, folderId: "archive" })
              }
              data-ocid="mail.preview.archive_button"
            >
              <Archive size={14} className="mr-2" /> Archive
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Email content */}
      <div className="flex-1 overflow-y-auto p-6">
        <h1 className="text-xl font-display font-semibold text-foreground mb-4">
          {email.subject || "(no subject)"}
        </h1>
        <div className="flex items-start gap-3 mb-6">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0 ${avatarBg}`}
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="font-semibold text-foreground">
                {email.fromName || email.fromEmail}
              </span>
              <span className="text-xs text-muted-foreground">
                &lt;{email.fromEmail}&gt;
              </span>
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              To: {email.toEmails.join(", ")}
            </div>
            {email.ccEmails.length > 0 && (
              <div className="text-xs text-muted-foreground">
                Cc: {email.ccEmails.join(", ")}
              </div>
            )}
            <div className="text-xs text-muted-foreground mt-0.5">
              {new Date(Number(email.createdAt) / 1_000_000).toLocaleString()}
            </div>
          </div>
        </div>
        <div
          className="prose prose-sm max-w-none text-foreground"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: email body from own canister
          dangerouslySetInnerHTML={{
            __html: email.bodyHtml || `<p>${email.bodyText}</p>`,
          }}
        />
        {email.attachmentIds.length > 0 && (
          <div className="mt-6 p-3 rounded-lg border border-border bg-muted/30">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground mb-2">
              <Paperclip size={14} /> {email.attachmentIds.length} attachment
              {email.attachmentIds.length > 1 ? "s" : ""}
            </div>
            {email.attachmentIds.map((id) => (
              <div
                key={id}
                className="flex items-center gap-2 text-xs text-muted-foreground py-1"
              >
                <Paperclip size={12} /> {id}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MailPage() {
  const params = useParams({ strict: false });
  const folder = (params as Record<string, string>).folder ?? "inbox";
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const isMobile = useIsMobile();
  const userId = currentUser?.id ?? "";

  const [page, setPage] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);
  const allEmailsRef = useRef<Email[]>([]);

  const { data, isLoading, refetch } = useEmails(userId, folder, {
    page: BigInt(page),
    limit: BigInt(50),
  });
  const { data: labels } = useLabels(userId);
  const updateEmail = useUpdateEmail();
  const deleteEmail = useDeleteEmail();

  const emails = data?.items ?? [];
  // accumulate for pagination
  if (page === 0) {
    allEmailsRef.current = emails;
  } else if (emails.length > 0) {
    const ids = new Set(allEmailsRef.current.map((e) => e.id));
    for (const e of emails) if (!ids.has(e.id)) allEmailsRef.current.push(e);
  }
  const allEmails = allEmailsRef.current;

  const selectedEmail = selectedEmailId
    ? (allEmails.find((e) => e.id === selectedEmailId) ?? null)
    : null;

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    if (selectedIds.size === allEmails.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(allEmails.map((e) => e.id)));
  }, [selectedIds.size, allEmails]);

  const openEmail = useCallback(
    (email: Email) => {
      setSelectedEmailId(email.id);
      if (!email.isRead) updateEmail.mutate({ ...email, isRead: true });
      if (!isMobile) return;
      navigate({
        to: "/mail/$folder/$emailId",
        params: { folder, emailId: email.id },
      });
    },
    [isMobile, navigate, folder, updateEmail],
  );

  const handleBulkDelete = async () => {
    for (const id of selectedIds) await deleteEmail.mutateAsync(id);
    setSelectedIds(new Set());
    if (selectedEmailId && selectedIds.has(selectedEmailId))
      setSelectedEmailId(null);
  };

  const handleBulkMarkRead = () => {
    for (const id of selectedIds) {
      const em = allEmails.find((e) => e.id === id);
      if (em) updateEmail.mutate({ ...em, isRead: true });
    }
    setSelectedIds(new Set());
  };

  const handleBulkStar = () => {
    for (const id of selectedIds) {
      const em = allEmails.find((e) => e.id === id);
      if (em) updateEmail.mutate({ ...em, isStarred: true });
    }
    setSelectedIds(new Set());
  };

  const handleBulkMove = (targetFolder: string) => {
    for (const id of selectedIds) {
      const em = allEmails.find((e) => e.id === id);
      if (em) updateEmail.mutate({ ...em, folderId: targetFolder });
    }
    setSelectedIds(new Set());
  };

  const folderLabel = folder.charAt(0).toUpperCase() + folder.slice(1);
  const emptyInfo = FOLDER_EMPTY[folder] ?? {
    icon: <Inbox size={48} />,
    msg: "No messages",
  };
  const hasMore = data ? Number(data.total) > allEmails.length : false;

  const labelMap = Object.fromEntries((labels ?? []).map((l) => [l.id, l]));

  return (
    <div className="flex h-full overflow-hidden" data-ocid="mail.page">
      {/* Email list panel */}
      <div
        className={`flex flex-col border-r border-border bg-background ${
          selectedEmail && !isMobile ? "w-80 xl:w-96 shrink-0" : "flex-1"
        }`}
      >
        {/* List header */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-card border-b border-border shrink-0">
          <Checkbox
            checked={
              allEmails.length > 0 && selectedIds.size === allEmails.length
            }
            onCheckedChange={selectAll}
            data-ocid="mail.select_all_checkbox"
            aria-label="Select all"
          />
          <div className="flex items-center gap-1.5 text-foreground">
            {FOLDER_ICONS[folder] ?? <Inbox size={16} />}
            <span className="font-semibold text-sm">{folderLabel}</span>
            {allEmails.length > 0 && (
              <Badge variant="secondary" className="text-xs px-1.5 py-0">
                {allEmails.length}
              </Badge>
            )}
          </div>
          <div className="flex-1" />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setPage(0);
              refetch();
            }}
            data-ocid="mail.refresh_button"
            aria-label="Refresh"
          >
            <RefreshCw size={15} />
          </Button>
        </div>

        {/* Bulk action bar */}
        {selectedIds.size > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 border-b border-border shrink-0 animate-in slide-in-from-top-1 duration-200">
            <span className="text-xs font-medium text-primary">
              {selectedIds.size} selected
            </span>
            <div className="flex-1" />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBulkMarkRead}
              data-ocid="mail.bulk.mark_read_button"
            >
              <MailOpen size={13} className="mr-1" /> Read
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBulkStar}
              data-ocid="mail.bulk.star_button"
            >
              <Star size={13} className="mr-1" /> Star
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  data-ocid="mail.bulk.move_button"
                >
                  <Tag size={13} className="mr-1" /> Move{" "}
                  <ChevronDown size={12} className="ml-0.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {["inbox", "archive", "spam", "trash"].map((f) => (
                  <DropdownMenuItem key={f} onClick={() => handleBulkMove(f)}>
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBulkDelete}
              data-ocid="mail.bulk.delete_button"
              className="text-destructive hover:text-destructive"
            >
              <Trash2 size={13} className="mr-1" /> Delete
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedIds(new Set())}
              aria-label="Clear selection"
              data-ocid="mail.bulk.clear_button"
            >
              <X size={14} />
            </Button>
          </div>
        )}

        {/* Email list */}
        <div className="flex-1 overflow-y-auto" data-ocid="mail.email_list">
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <EmailSkeleton key={`skeleton-${i}`} />
            ))
          ) : allEmails.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground py-16"
              data-ocid="mail.empty_state"
            >
              <div className="opacity-30">{emptyInfo.icon}</div>
              <p className="text-sm font-medium">{emptyInfo.msg}</p>
            </div>
          ) : (
            allEmails.map((email, i) => (
              <EmailRow
                key={email.id}
                email={email}
                index={i + 1}
                isSelected={selectedIds.has(email.id)}
                isActive={selectedEmailId === email.id}
                folder={folder}
                labelMap={labelMap}
                onToggleSelect={toggleSelect}
                onOpen={openEmail}
                onStar={(em) =>
                  updateEmail.mutate({ ...em, isStarred: !em.isStarred })
                }
              />
            ))
          )}
          {hasMore && (
            <div className="flex justify-center py-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => p + 1)}
                data-ocid="mail.load_more_button"
              >
                Load more
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Preview pane (desktop only) */}
      {!isMobile && selectedEmail && (
        <div className="flex-1 min-w-0 overflow-hidden">
          <PreviewPane
            email={selectedEmail}
            folder={folder}
            onClose={() => setSelectedEmailId(null)}
          />
        </div>
      )}

      {/* No email selected placeholder */}
      {!isMobile && !selectedEmail && allEmails.length > 0 && (
        <div
          className="flex-1 flex items-center justify-center text-muted-foreground text-sm"
          data-ocid="mail.no_selection"
        >
          <div className="text-center">
            <MailOpen size={40} className="mx-auto mb-3 opacity-30" />
            <p>Select an email to read</p>
          </div>
        </div>
      )}
    </div>
  );
}

interface EmailRowProps {
  email: Email;
  index: number;
  isSelected: boolean;
  isActive: boolean;
  folder: string;
  labelMap: Record<string, { id: string; name: string; color: string }>;
  onToggleSelect: (id: string) => void;
  onOpen: (email: Email) => void;
  onStar: (email: Email) => void;
}

function EmailRow({
  email,
  index,
  isSelected,
  isActive,
  folder: _folder,
  labelMap,
  onToggleSelect,
  onOpen,
  onStar,
}: EmailRowProps) {
  const initials = getInitials(email.fromName || email.fromEmail);
  const avatarBg = getAvatarColor(email.fromEmail);
  const ts = formatRelativeTime(Number(email.createdAt) / 1_000_000);

  return (
    <button
      type="button"
      tabIndex={0}
      data-ocid={`mail.item.${index}`}
      onClick={() => onOpen(email)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen(email);
      }}
      className={`group relative flex items-center gap-3 px-4 py-3 border-b border-border cursor-pointer select-none transition-colors duration-150 w-full text-left ${
        isActive
          ? "bg-primary/10 border-l-2 border-l-primary"
          : isSelected
            ? "bg-secondary/60"
            : !email.isRead
              ? "bg-card hover:bg-muted/50"
              : "bg-background hover:bg-muted/30"
      }`}
    >
      {/* Checkbox — show on hover/select */}
      <div
        className={`shrink-0 transition-opacity duration-150 ${
          isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleSelect(email.id);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.stopPropagation();
            onToggleSelect(email.id);
          }
        }}
        role="button"
        tabIndex={-1}
        aria-label="Select email"
      >
        <Checkbox
          checked={isSelected}
          onCheckedChange={() => onToggleSelect(email.id)}
          data-ocid={`mail.checkbox.${index}`}
        />
      </div>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${avatarBg} ${
          isSelected ? "opacity-0" : "opacity-100"
        } group-hover:${isSelected ? "opacity-0" : "opacity-100"} absolute left-10 group-hover:left-10 transition-all duration-150`}
      >
        {initials}
      </div>
      <div className="w-8 shrink-0" />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-sm truncate ${!email.isRead ? "font-semibold text-foreground" : "font-normal text-foreground/80"}`}
          >
            {email.fromName || email.fromEmail}
          </span>
          <span className="text-xs text-muted-foreground shrink-0">{ts}</span>
        </div>
        <div className="flex items-center gap-1">
          <span
            className={`text-xs truncate flex-1 ${!email.isRead ? "font-semibold text-foreground" : "text-foreground/70"}`}
          >
            {email.subject || "(no subject)"}
          </span>
          {email.attachmentIds.length > 0 && (
            <Paperclip size={11} className="shrink-0 text-muted-foreground" />
          )}
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span className="text-xs text-muted-foreground truncate flex-1">
            {email.bodyText?.slice(0, 80) ?? ""}
          </span>
          {email.labels.length > 0 && (
            <div className="flex items-center gap-1 shrink-0">
              {email.labels.slice(0, 2).map((lid) => {
                const lbl = labelMap[lid];
                if (!lbl) return null;
                const colorClass = LABEL_COLORS[lbl.color] ?? "bg-primary";
                return (
                  <span
                    key={lid}
                    className={`inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full text-white ${colorClass}`}
                  >
                    {lbl.name}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Star */}
      <button
        type="button"
        data-ocid={`mail.star.${index}`}
        onClick={(e) => {
          e.stopPropagation();
          onStar(email);
        }}
        className={`shrink-0 p-1 rounded transition-colors duration-150 hover:text-yellow-400 ${
          email.isStarred
            ? "text-yellow-400"
            : "text-muted-foreground opacity-0 group-hover:opacity-100"
        }`}
        aria-label={email.isStarred ? "Unstar" : "Star"}
      >
        <Star size={14} className={email.isStarred ? "fill-current" : ""} />
      </button>
    </button>
  );
}
