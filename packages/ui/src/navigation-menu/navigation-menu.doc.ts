import { defineDoc } from "../doc.ts";

export default defineDoc({
  id: "navigation-menu",
  name: "Navigation Menu",
  keywords: ["导航菜单", "顶部导航", "navbar", "header"],
  group: "navigation",
  primitive: "navigation-menu",
  description: {
    en: "The main links of a site. A trigger opens a panel of links, which follows from one to the next.",
    zh: "站点的主要链接。按钮展开一组链接，切换时面板跟着移动。",
  },
  usage: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@my-design/ui/navigation-menu";

<NavigationMenu aria-label="Main">
  <NavigationMenuItem value="writing">
    <NavigationMenuTrigger>Writing</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="/notes">Notes</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
  <NavigationMenuItem>
    <NavigationMenuLink href="/about">About</NavigationMenuLink>
  </NavigationMenuItem>
</NavigationMenu>`,
  props: [
    {
      name: "NavigationMenu.aria-label",
      type: "string",
      text: { en: "Names the navigation for screen readers.", zh: "读屏软件读出的导航名称。" },
    },
    {
      name: "NavigationMenuItem.value",
      type: "string",
      text: { en: "Identifies an item that opens a panel.", zh: "会展开面板的项的标识。" },
    },
  ],
  examples: { Site: { en: "Site header", zh: "站点顶部" } },
  demo: {
    en: {
      label: "Main",
      about: "About",
      menus: [
        {
          id: "writing",
          title: "Writing",
          links: [
            ["Notes", "Short and often"],
            ["Articles", "Longer pieces"],
          ],
        },
        {
          id: "work",
          title: "Work",
          links: [
            ["Projects", "What I build"],
            ["Photos", "What I saw"],
          ],
        },
      ],
    },
    zh: {
      label: "主导航",
      about: "关于",
      menus: [
        {
          id: "writing",
          title: "文字",
          links: [
            ["笔记", "短的，常写"],
            ["文章", "长一些的"],
          ],
        },
        {
          id: "work",
          title: "作品",
          links: [
            ["项目", "做过的东西"],
            ["照片", "看到的东西"],
          ],
        },
      ],
    },
  },
});
