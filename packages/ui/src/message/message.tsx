import { createSignal, merge, omit } from "solid-js";
import type { ComponentProps } from "@solidjs/web";
import { ArrowUp } from "@lucide/solid";
import { IconButton } from "../icon-button/icon-button";
import { ScrollArea, type ScrollAreaProps } from "../scroll-area/scroll-area";
import { Textarea } from "../textarea/textarea";
import "./message.css";

/** Follows new messages until the reader scrolls up. */
export function MessageList(props: Omit<ScrollAreaProps, "role" | "stickToEnd">) {
  return (
    <div data-slot="message-list">
      <ScrollArea role="log" stickToEnd {...props} />
    </div>
  );
}

export function Message(props: ComponentProps<"div"> & { align?: "start" | "end" }) {
  const part = merge({ align: "start" }, props);
  return <div data-slot="message" data-align={part.align} {...omit(part, "align")} />;
}

export function MessageContent(props: ComponentProps<"div">) {
  return <div data-slot="message-content" {...props} />;
}

export function MessageFooter(props: ComponentProps<"p">) {
  return <p data-slot="message-footer" {...props} />;
}

export function MessageInput(props: {
  placeholder: string;
  sendLabel: string;
  disabled?: boolean;
  onSend: (text: string) => void;
}) {
  const [text, setText] = createSignal("");
  return (
    <form
      data-slot="message-input"
      onSubmit={(event) => {
        event.preventDefault();
        if (!text().trim() || props.disabled) return;
        props.onSend(text().trim());
        setText("");
      }}
    >
      <Textarea
        autoResize
        rows={1}
        value={text()}
        onValueChange={setText}
        placeholder={props.placeholder}
        aria-label={props.placeholder}
        onKeyDown={(event) => {
          // Enter also confirms a word in Chinese input methods.
          if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
          event.preventDefault();
          event.currentTarget.form?.requestSubmit();
        }}
      />
      <IconButton
        icon={ArrowUp}
        label={props.sendLabel}
        variant="default"
        type="submit"
        disabled={props.disabled}
      />
    </form>
  );
}
