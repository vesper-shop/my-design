import { createEffect, createSignal, For, Show, untrack } from "solid-js";
import { Check, Download, Link, Reply, Share2, Trash2, X } from "@lucide/solid";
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
} from "@my-design/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@my-design/ui/avatar";
import { Button } from "@my-design/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@my-design/ui/dialog";
import { Field, FieldError, FieldLabel } from "@my-design/ui/field";
import { IconButton } from "@my-design/ui/icon-button";
import { Input } from "@my-design/ui/input";
import { Textarea } from "@my-design/ui/textarea";
import { content } from "../lib/i18n";
import { downloadText } from "../lib/download";
import { rejectBlank } from "../lib/validity";

interface Comment {
  id: string;
  name: string;
  body: string;
  meta: string;
  replyTo: string;
  author: boolean;
}

const emptyForm: Record<string, string> = { name: "", email: "", message: "" };
const c = () => content().interactions;

function ShareDialog(props: { comments: Comment[] }) {
  const [status, setStatus] = createSignal<"copied" | "copyError" | null>(null);
  const message = () => {
    const current = status();
    return current && c()[current];
  };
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
      <DialogTrigger render={(part) => <IconButton icon={Share2} label={c().share} {...part} />} />
      <DialogContent closeLabel={content().labels.close}>
        <DialogHeader>
          <DialogTitle>{c().shareTitle}</DialogTitle>
          <DialogDescription>{c().shareDescription}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={() =>
              downloadText(
                props.comments
                  .map((comment) => `## ${comment.name}\n\n${comment.body}\n`)
                  .join("\n"),
                "comments.md",
              )
            }
          >
            <Download aria-hidden="true" />
            {c().download}
          </Button>
          <Button onClick={copyLink}>
            <Show when={status() === "copied"} fallback={<Link aria-hidden="true" />}>
              <Check aria-hidden="true" />
            </Show>
            {c().copyLink}
          </Button>
        </DialogFooter>
        <p class="small muted share-status" role="status">
          {message()}
        </p>
        <Show when={status() === "copyError"}>
          <code>{url}</code>
        </Show>
      </DialogContent>
    </Dialog>
  );
}

export function Comments() {
  const [comments, setComments] = createSignal(untrack(() => c().comments));
  const [replyTo, setReplyTo] = createSignal("");
  const [draft, setDraft] = createSignal(emptyForm);
  const [pending, setPending] = createSignal(false);
  const [submissions, setSubmissions] = createSignal([0]);
  const [status, setStatus] = createSignal<"success" | "removed" | null>(null);
  const message = () => {
    const current = status();
    return current && c()[current];
  };
  createEffect(pending, (sending) => {
    if (!sending) return;
    const timer = setTimeout(() => {
      setComments([
        ...comments(),
        {
          id: crypto.randomUUID(),
          name: draft().name.trim(),
          body: draft().message.trim(),
          meta: c().you,
          replyTo: replyTo(),
          author: false,
        },
      ]);
      setDraft(emptyForm);
      setPending(false);
      setReplyTo("");
      setSubmissions([submissions()[0] + 1]);
      setStatus("success");
    }, 500);
    return () => clearTimeout(timer);
  });
  const shown = () =>
    comments().map((stored) => c().comments.find((sample) => sample.id === stored.id) ?? stored);
  return (
    <>
      <div class="split-row thread-heading">
        <h4>{c().threadTitle}</h4>
        <div class="button-row">
          <ShareDialog comments={comments()} />
          <AlertDialog>
            <AlertDialogTrigger
              disabled={!comments().length || pending()}
              render={(part) => <IconButton icon={Trash2} label={c().delete} {...part} />}
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{c().deleteTitle}</AlertDialogTitle>
                <AlertDialogDescription>{c().deleteDescription}</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{c().cancel}</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => {
                    setComments(comments().slice(0, -1));
                    setStatus("removed");
                  }}
                >
                  {c().confirm}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
      <ul class="plain-list comment-thread">
        <For each={shown()} keyed={(comment) => comment.id}>
          {(comment) => (
            <li class={comment().replyTo ? "comment-reply" : undefined}>
              <Avatar size="sm" aria-hidden="true">
                <AvatarFallback>{comment().name.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <div>
                <div class="comment-meta small">
                  <strong>{comment().name}</strong>
                  <Show when={comment().author}>
                    <span class="muted">{c().author}</span>
                  </Show>
                  <span class="meta">{comment().meta}</span>
                </div>
                <Show when={comment().replyTo}>
                  <p class="small muted">
                    {c().replying} {comment().replyTo}
                  </p>
                </Show>
                <p>{comment().body}</p>
                <IconButton
                  icon={Reply}
                  label={`${c().reply}: ${comment().name}`}
                  size="icon-sm"
                  disabled={pending()}
                  onClick={() => {
                    setReplyTo(comment().name);
                    document.getElementById("comment-message")?.focus();
                  }}
                />
              </div>
            </li>
          )}
        </For>
      </ul>
      <Show when={!comments().length}>
        <p class="small muted">{c().noComments}</p>
      </Show>
      <For each={submissions()}>
        {() => (
          <form
            class="comment-form"
            aria-busy={pending() ? "true" : "false"}
            onSubmit={(event) => {
              event.preventDefault();
              if (pending()) return;
              setStatus(null);
              setPending(true);
            }}
          >
            <For each={c().fields} keyed={(field) => field.id}>
              {(field) => (
                <Field name={field().id}>
                  <FieldLabel>{field().label}</FieldLabel>
                  <Show
                    when={field().id === "message"}
                    fallback={
                      <Input
                        type={field().id === "email" ? "email" : "text"}
                        autocomplete={field().id === "email" ? "email" : "name"}
                        placeholder={field().placeholder}
                        value={draft()[field().id]}
                        onInput={rejectBlank}
                        onValueChange={(value) => setDraft({ ...draft(), [field().id]: value })}
                        readonly={pending()}
                        required
                      />
                    }
                  >
                    <Textarea
                      id="comment-message"
                      rows={4}
                      placeholder={field().placeholder}
                      value={draft()[field().id]}
                      onInput={rejectBlank}
                      onValueChange={(value) => setDraft({ ...draft(), [field().id]: value })}
                      readonly={pending()}
                      required
                    />
                  </Show>
                  <FieldError match="valueMissing">{c().required}</FieldError>
                  <FieldError match="customError">{c().required}</FieldError>
                  <FieldError match="typeMismatch">{c().invalidEmail}</FieldError>
                </Field>
              )}
            </For>
            <Show when={replyTo()}>
              <div class="split-row small muted">
                <span>
                  {c().replying} {replyTo()}
                </span>
                <IconButton
                  icon={X}
                  label={c().cancelReply}
                  size="icon-sm"
                  onClick={() => setReplyTo("")}
                  disabled={pending()}
                />
              </div>
            </Show>
            <div class="split-row form-footer">
              <Button type="submit" disabled={pending()}>
                {pending() ? c().pending : c().submit}
              </Button>
              <p class="small muted" role="status">
                {message()}
              </p>
            </div>
          </form>
        )}
      </For>
    </>
  );
}
