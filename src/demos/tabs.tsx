import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useDemo } from "../lib/i18n";

function Basic() {
  const c = useDemo("tabs");
  return (
    <Tabs defaultValue="preview">
      <TabsList aria-label={c.label}>
        <TabsTrigger value="preview">{c.preview}</TabsTrigger>
        <TabsTrigger value="history">{c.history}</TabsTrigger>
        <TabsTrigger value="comments" disabled>
          {c.comments}
        </TabsTrigger>
      </TabsList>
      <TabsContent value="preview">{c.previewText}</TabsContent>
      <TabsContent value="history">{c.historyText}</TabsContent>
    </Tabs>
  );
}

export default [Basic];
