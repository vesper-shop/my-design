import { useEffect, useRef, useState, type ComponentProps } from "react";
import { ArrowUp } from "lucide-react";
import { IconButton } from "./icon-button";
import { Textarea } from "./textarea";

/** Follows new messages until the reader scrolls up. */
export function MessageList({ children, ...props }: ComponentProps<"div">) {
  const list = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  useEffect(() => {
    const element = list.current;
    if (element && following.current) element.scrollTop = element.scrollHeight;
  }, [children]);
  return (
    <div
      data-slot="message-list"
      ref={list}
      role="log"
      tabIndex={0}
      onScroll={({ currentTarget: element }) => {
        following.current = element.scrollHeight - element.scrollTop - element.clientHeight < 40;
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export function Message({
  align = "start",
  ...props
}: ComponentProps<"div"> & { align?: "start" | "end" }) {
  return <div data-slot="message" data-align={align} {...props} />;
}

export function MessageContent(props: ComponentProps<"div">) {
  return <div data-slot="message-content" {...props} />;
}

export function MessageFooter(props: ComponentProps<"p">) {
  return <p data-slot="message-footer" {...props} />;
}

export function MessageInput({
  placeholder,
  sendLabel,
  disabled = false,
  onSend,
}: {
  placeholder: string;
  sendLabel: string;
  disabled?: boolean;
  onSend: (text: string) => void;
}) {
  const [text, setText] = useState("");
  return (
    <form
      data-slot="message-input"
      onSubmit={(event) => {
        event.preventDefault();
        if (!text.trim() || disabled) return;
        onSend(text.trim());
        setText("");
      }}
    >
      <Textarea
        autoResize
        rows={1}
        value={text}
        onValueChange={setText}
        placeholder={placeholder}
        aria-label={placeholder}
        onKeyDown={(event) => {
          // Enter also confirms a word in Chinese input methods.
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
          event.preventDefault();
          event.currentTarget.form?.requestSubmit();
        }}
      />
      <IconButton
        icon={ArrowUp}
        label={sendLabel}
        variant="default"
        type="submit"
        disabled={disabled}
      />
    </form>
  );
}
