import { For, Show } from "solid-js";
import { Laptop, Smartphone } from "@lucide/solid";
import { Button } from "../button/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "./item";
import { defineDemos } from "../doc";
import doc from "./item.doc";

export default defineDemos(doc, {
  List(props) {
    return (
      <ItemGroup>
        <For each={props.text.devices} keyed={([id]) => id}>
          {(device) => (
            <Item>
              <Show when={device()[0] === "phone"} fallback={<Laptop aria-hidden="true" />}>
                <Smartphone aria-hidden="true" />
              </Show>
              <ItemContent>
                <ItemTitle>{device()[1]}</ItemTitle>
                <ItemDescription>{device()[2]}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <Button variant="outline" size="sm">
                  {props.text.signOut}
                </Button>
              </ItemActions>
            </Item>
          )}
        </For>
      </ItemGroup>
    );
  },
});
