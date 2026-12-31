import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible";
import { defineDemos } from "../doc";
import doc from "./collapsible.doc";

export default defineDemos(doc, {
  Basic(props) {
    return (
      <Collapsible defaultOpen>
        <CollapsibleTrigger>{props.text.trigger}</CollapsibleTrigger>
        <CollapsibleContent>
          <ul class="plain-list small">
            <li>src/app.tsx</li>
            <li>src/styles/tokens.css</li>
            <li>package.json</li>
          </ul>
        </CollapsibleContent>
      </Collapsible>
    );
  },
});
