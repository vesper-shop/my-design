import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../components/ui/collapsible";
import { useDemo } from "../lib/i18n";

function Basic() {
  const c = useDemo("collapsible");
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger>{c.trigger}</CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="plain-list small">
          <li>src/app.tsx</li>
          <li>src/styles/tokens.css</li>
          <li>package.json</li>
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default [Basic];
