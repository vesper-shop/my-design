import { omit } from "solid-js";
import {
  TabsIndicator,
  TabsList as TabsListPrimitive,
  type TabsListState,
} from "@ui-sdk/solid/tabs";
import type { ContentProps } from "../part";
import "./tabs.css";

export { Tabs, TabsPanel as TabsContent, TabsTab as TabsTrigger } from "@ui-sdk/solid/tabs";

export function TabsList(props: ContentProps<"div", TabsListState>) {
  return (
    <TabsListPrimitive {...omit(props, "children")}>
      {props.children}
      <TabsIndicator />
    </TabsListPrimitive>
  );
}
