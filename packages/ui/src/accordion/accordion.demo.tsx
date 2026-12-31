import { For } from "solid-js";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";
import { defineDemos } from "../doc";
import doc from "./accordion.doc";

export default defineDemos(doc, {
  Questions(props) {
    return (
      <Accordion defaultValue={["save"]}>
        <For each={props.text.items} keyed={([id]) => id}>
          {(item) => (
            <AccordionItem value={item()[0]}>
              <AccordionTrigger>{item()[1]}</AccordionTrigger>
              <AccordionContent>{item()[2]}</AccordionContent>
            </AccordionItem>
          )}
        </For>
      </Accordion>
    );
  },
});
