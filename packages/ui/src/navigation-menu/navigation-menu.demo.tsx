import { For } from "solid-js";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "./navigation-menu";
import { defineDemos } from "../doc";
import doc from "./navigation-menu.doc";

export default defineDemos(doc, {
  Site(props) {
    return (
      <NavigationMenu aria-label={props.text.label}>
        <For each={props.text.menus} keyed={(menu) => menu.id}>
          {(menu) => (
            <NavigationMenuItem value={menu().id}>
              <NavigationMenuTrigger>{menu().title}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <For each={menu().links} keyed={false}>
                  {(link) => (
                    <NavigationMenuLink href="#">
                      {link()[0]}
                      <span>{link()[1]}</span>
                    </NavigationMenuLink>
                  )}
                </For>
              </NavigationMenuContent>
            </NavigationMenuItem>
          )}
        </For>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">{props.text.about}</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenu>
    );
  },
});
