import { useEffect, useState } from "react";
import {
  Message,
  MessageContent,
  MessageFooter,
  MessageInput,
  MessageList,
} from "../components/ui/message";
import { Spinner } from "../components/ui/spinner";
import { useDemo } from "../lib/i18n";

function Conversation() {
  const c = useDemo("message");
  const [sent, setSent] = useState<string[]>([]);
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => setWaiting(false), 1200);
    return () => clearTimeout(timer);
  }, [waiting]);
  return (
    <div className="stack">
      <MessageList aria-label={c.label}>
        <Message align="end">
          <MessageContent>{c.question}</MessageContent>
          <MessageFooter>14:32</MessageFooter>
        </Message>
        <Message>
          <MessageContent>{c.answer}</MessageContent>
        </Message>
        {sent.flatMap((text, index) => [
          <Message align="end" key={`${index}-sent`}>
            <MessageContent>{text}</MessageContent>
          </Message>,
          <Message key={`${index}-reply`}>
            <MessageContent>
              {waiting && index === sent.length - 1 ? (
                <span data-slot="status">
                  <Spinner />
                  {c.thinking}
                </span>
              ) : (
                c.reply
              )}
            </MessageContent>
          </Message>,
        ])}
      </MessageList>
      <MessageInput
        placeholder={c.placeholder}
        sendLabel={c.send}
        disabled={waiting}
        onSend={(text) => {
          setSent([...sent, text]);
          setWaiting(true);
        }}
      />
    </div>
  );
}

export default [Conversation];
