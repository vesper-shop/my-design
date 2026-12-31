import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "message",
  name: "Message",
  keywords: ["消息", "聊天", "对话", "chat"],
  group: "display",
  primitive: null,
  description: {
    en: "A conversation. The list follows new messages until you scroll up.",
    zh: "对话内容。列表会跟着新消息滚动，往上翻就停住。",
  },
  usage: `import {
  Message,
  MessageContent,
  MessageFooter,
  MessageInput,
  MessageList,
} from "@my-design/ui/message";

<MessageList label="Conversation">
  <Message align="end">
    <MessageContent>Which font is this?</MessageContent>
    <MessageFooter>14:32</MessageFooter>
  </Message>
</MessageList>
<MessageInput placeholder="Write a message" sendLabel="Send" onSend={send} />`,
  props: [
    {
      name: "Message.align",
      type: '"start" | "end"',
      default: '"start"',
      text: { en: "The side the message is on.", zh: "消息在哪一侧。" },
    },
    {
      name: "MessageInput.onSend",
      type: "(text: string) => void",
      text: {
        en: "Runs on Enter or the send button. Shift+Enter adds a line.",
        zh: "按回车或发送按钮时执行，Shift+回车换行。",
      },
    },
    {
      name: "MessageInput.disabled",
      type: "boolean",
      default: "false",
      text: { en: "Stops sending while a reply is on its way.", zh: "等待回复时不能发送。" },
    },
  ],
  examples: { Conversation: { en: "Conversation", zh: "对话" } },
  demo: {
    en: {
      label: "Conversation",
      question: "How wide should a line of Chinese text be?",
      answer: "35 to 40 characters. Set max-width to 40ic and it follows the font size.",
      reply: "This is a demo, so nobody is answering.",
      thinking: "Writing",
      placeholder: "Write a message",
      send: "Send",
    },
    zh: {
      label: "对话",
      question: "中文正文一行放多少个字？",
      answer: "35 到 40 个字。把 max-width 设成 40ic，会跟着字号变。",
      reply: "这里是示例，没有人在回复。",
      thinking: "正在回复",
      placeholder: "写一条消息",
      send: "发送",
    },
  },
});
