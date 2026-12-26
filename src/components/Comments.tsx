import { useEffect, useState } from "react";
import { Check, Download, Link, Reply, Share2, Trash2, X } from "lucide-react";
import { useContent } from "../lib/i18n";
import { downloadText } from "../lib/download";
import { rejectBlank } from "../lib/validity";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { IconButton } from "./ui/icon-button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

type Comment = ReturnType<typeof useContent>["interactions"]["comments"][number];

const emptyForm: Record<string, string> = { name: "", email: "", message: "" };

function ShareDialog({ comments }: { comments: Comment[] }) {
  const { labels, interactions: c } = useContent();
  const [status, setStatus] = useState<"copied" | "copyError" | null>(null);
  const url = new URL("#patterns", location.href).href;
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("copyError");
    }
  }
  return (
    <Dialog presentation="sheet" onOpenChange={() => setStatus(null)}>
      <DialogTrigger render={<IconButton icon={Share2} label={c.share} />} />
      <DialogContent closeLabel={labels.close}>
        <DialogHeader>
          <DialogTitle>{c.shareTitle}</DialogTitle>
          <DialogDescription>{c.shareDescription}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() =>
              downloadText(
                comments.map((comment) => `## ${comment.name}\n\n${comment.body}\n`).join("\n"),
                "comments.md",
              )
            }
          >
            <Download aria-hidden="true" />
            {c.download}
          </Button>
          <Button onClick={copyLink}>
            {status === "copied" ? <Check aria-hidden="true" /> : <Link aria-hidden="true" />}
            {c.copyLink}
          </Button>
        </DialogFooter>
        <p className="small muted share-status" role="status">
          {status && c[status]}
        </p>
        {status === "copyError" && <code>{url}</code>}
      </DialogContent>
    </Dialog>
  );
}

export function Comments() {
  const c = useContent().interactions;
  const [comments, setComments] = useState(c.comments);
  const [replyTo, setReplyTo] = useState("");
  const [draft, setDraft] = useState(emptyForm);
  const [pending, setPending] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [status, setStatus] = useState<"success" | "removed" | null>(null);
  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => {
      setComments((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          name: draft.name.trim(),
          body: draft.message.trim(),
          meta: c.you,
          replyTo,
          author: false,
        },
      ]);
      setDraft(emptyForm);
      setPending(false);
      setReplyTo("");
      setFormKey((key) => key + 1);
      setStatus("success");
    }, 500);
    return () => clearTimeout(timer);
  }, [pending]);
  return (
    <>
      <div className="split-row thread-heading">
        <h4>{c.threadTitle}</h4>
        <div className="button-row">
          <ShareDialog comments={comments} />
          <AlertDialog>
            <AlertDialogTrigger
              disabled={!comments.length || pending}
              render={<IconButton icon={Trash2} label={c.delete} />}
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{c.deleteTitle}</AlertDialogTitle>
                <AlertDialogDescription>{c.deleteDescription}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{c.cancel}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    setComments(comments.slice(0, -1));
                    setStatus("removed");
                  }}
                >
                  {c.confirm}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
      <ul className="plain-list comment-thread">
        {comments.map((storedComment) => {
          const comment =
            c.comments.find((sample) => sample.id === storedComment.id) ?? storedComment;
          return (
            <li key={comment.id} className={comment.replyTo ? "comment-reply" : undefined}>
              <Avatar size="sm" aria-hidden="true">
                <AvatarFallback>{comment.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="comment-meta small">
                  <strong>{comment.name}</strong>
                  {comment.author && <span className="muted">{c.author}</span>}
                  <span className="meta">{comment.meta}</span>
                </div>
                {comment.replyTo && (
                  <p className="small muted">
                    {c.replying} {comment.replyTo}
                  </p>
                )}
                <p>{comment.body}</p>
                <IconButton
                  icon={Reply}
                  label={`${c.reply}: ${comment.name}`}
                  size="icon-sm"
                  disabled={pending}
                  onClick={() => {
                    setReplyTo(comment.name);
                    document.getElementById("comment-message")?.focus();
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      {!comments.length && <p className="small muted">{c.noComments}</p>}
      <form
        className="comment-form"
        key={formKey}
        aria-busy={pending}
        onSubmit={(event) => {
          event.preventDefault();
          if (pending) return;
          setStatus(null);
          setPending(true);
        }}
      >
        {c.fields.map(({ id, label, placeholder }) => (
          <Field key={id} name={id}>
            <FieldLabel>{label}</FieldLabel>
            {id === "message" ? (
              <Textarea
                id="comment-message"
                rows={4}
                placeholder={placeholder}
                value={draft[id]}
                onInput={rejectBlank}
                onValueChange={(value) => setDraft({ ...draft, [id]: value })}
                readOnly={pending}
                required
              />
            ) : (
              <Input
                type={id === "email" ? "email" : "text"}
                autoComplete={id}
                placeholder={placeholder}
                value={draft[id]}
                onInput={rejectBlank}
                onValueChange={(value) => setDraft({ ...draft, [id]: value })}
                readOnly={pending}
                required
              />
            )}
            <FieldError match="valueMissing">{c.required}</FieldError>
            <FieldError match="customError">{c.required}</FieldError>
            <FieldError match="typeMismatch">{c.invalidEmail}</FieldError>
          </Field>
        ))}
        {replyTo && (
          <div className="split-row small muted">
            <span>
              {c.replying} {replyTo}
            </span>
            <IconButton
              icon={X}
              label={c.cancelReply}
              size="icon-sm"
              onClick={() => setReplyTo("")}
              disabled={pending}
            />
          </div>
        )}
        <div className="split-row form-footer">
          <Button type="submit" disabled={pending}>
            {pending ? c.pending : c.submit}
          </Button>
          <p className="small muted" role="status">
            {status && c[status]}
          </p>
        </div>
      </form>
    </>
  );
}
