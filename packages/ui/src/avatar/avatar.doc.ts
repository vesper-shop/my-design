import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "avatar",
  name: "Avatar",
  keywords: ["头像"],
  group: "display",
  primitive: "avatar",
  description: {
    en: "A picture of a person, or the first letter of the name until it loads.",
    zh: "人物头像，图片加载出来之前显示名字的第一个字。",
  },
  usage: `import { Avatar, AvatarFallback, AvatarImage } from "@my-design/ui/avatar";

<Avatar>
  <AvatarImage src="/avatar.webp" alt="" />
  <AvatarFallback>M</AvatarFallback>
</Avatar>`,
  props: [
    {
      name: "Avatar.size",
      type: '"sm" | "default" | "lg"',
      default: '"default"',
      text: { en: "28, 36 or 48 px.", zh: "28、36 或 48 px。" },
    },
  ],
  examples: {
    ImageAndLetter: { en: "Image and letter", zh: "图片与文字" },
    Sizes: { en: "Sizes", zh: "尺寸" },
  },
  demo: { en: { name: "Mira" }, zh: { name: "Mira" } },
});
