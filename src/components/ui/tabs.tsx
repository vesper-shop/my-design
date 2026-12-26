import { TabsIndicator, TabsList as TabsListPrimitive } from "@ui-sdk/react/tabs";
import type { PartProps } from "./part";

export { Tabs, TabsPanel as TabsContent, TabsTab as TabsTrigger } from "@ui-sdk/react/tabs";

export function TabsList({ children, ...props }: PartProps<typeof TabsListPrimitive>) {
  return (
    <TabsListPrimitive {...props}>
      {children}
      <TabsIndicator />
    </TabsListPrimitive>
  );
}
