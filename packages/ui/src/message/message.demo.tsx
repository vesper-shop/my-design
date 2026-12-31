import { createEffect, createSignal, For, Show } from "solid-js";
import { Message, MessageContent, MessageFooter, MessageInput, MessageList } from "./message";
import { Spinner } from "../spinner/spinner";
import { defineDemos } from "../doc";
import doc from "./message.doc";

export default defineDemos(doc, {
  Conversation(props) {
    const [sent, setSent] = createSignal<string[]>([]);
    const [waiting, setWaiting] = createSignal(false);
    createEffect(waiting, (pending) => {
      if (!pending) return;
      const timer = setTimeout(() => setWaiting(false), 1200);
      return () => clearTimeout(timer);
    });
    return (
      <div class="stack">
        <MessageList label={props.text.label}>
          <Message align="end">
            <MessageContent>{props.text.question}</MessageContent>
            <MessageFooter>14:32</MessageFooter>
          </Message>
          <Message>
            <MessageContent>{props.text.answer}</MessageContent>
          </Message>
          <For each={sent()} keyed={false}>
            {(text, index) => (
              <>
                <Message align="end">
                  <MessageContent>{text()}</MessageContent>
                </Message>
                <Message>
                  <MessageContent>
                    <Show
                      when={waiting() && index === sent().length - 1}
                      fallback={props.text.reply}
                    >
                      <span data-slot="status">
                        <Spinner />
                        {props.text.thinking}
                      </span>
                    </Show>
                  </MessageContent>
                </Message>
              </>
            )}
          </For>
        </MessageList>
        <MessageInput
          placeholder={props.text.placeholder}
          sendLabel={props.text.send}
          disabled={waiting()}
          onSend={(text) => {
            setSent([...sent(), text]);
            setWaiting(true);
          }}
        />
      </div>
    );
  },
});
