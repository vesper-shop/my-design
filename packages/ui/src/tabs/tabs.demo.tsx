import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { defineDemos } from "../doc";
import doc from "./tabs.doc";

export default defineDemos(doc, {
  Basic(props) {
    return (
      <Tabs defaultValue="preview">
        <TabsList aria-label={props.text.label}>
          <TabsTrigger value="preview">{props.text.preview}</TabsTrigger>
          <TabsTrigger value="history">{props.text.history}</TabsTrigger>
          <TabsTrigger value="comments" disabled>
            {props.text.comments}
          </TabsTrigger>
        </TabsList>
        <TabsContent value="preview">{props.text.previewText}</TabsContent>
        <TabsContent value="history">{props.text.historyText}</TabsContent>
      </Tabs>
    );
  },
});
