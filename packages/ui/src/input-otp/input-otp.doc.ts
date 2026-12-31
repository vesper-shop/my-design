import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "input-otp",
  name: "Input OTP",
  keywords: ["验证码", "one-time code", "pin"],
  group: "forms",
  primitive: "otp-input",
  description: {
    en: "A one-time code, one box per character. Paste and autofill work.",
    zh: "一次性验证码，一格一位。可以粘贴，也能自动填入。",
  },
  usage: `import { InputOTP } from "@my-design/ui/input-otp";

<InputOTP aria-label="Code" onComplete={(code) => verify(code)} />`,
  props: [
    {
      name: "maxLength",
      type: "number",
      default: "6",
      text: { en: "How many characters the code has.", zh: "验证码的位数。" },
    },
    {
      name: "onComplete",
      type: "(code: string) => void",
      text: { en: "Runs when the last box is filled.", zh: "填完最后一格时调用。" },
    },
  ],
  examples: { Code: { en: "Six digits", zh: "六位数字" } },
  demo: { en: { label: "Code from the email" }, zh: { label: "邮件里的验证码" } },
});
