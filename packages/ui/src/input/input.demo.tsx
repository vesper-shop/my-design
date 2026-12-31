import { Search } from "@lucide/solid";
import { Input, InputClear, InputGroup } from "./input";
import { defineDemos } from "../doc";
import doc from "./input.doc";

export default defineDemos(doc, {
  States(props) {
    return (
      <div class="stack">
        <Input aria-label={props.text.label} placeholder={props.text.placeholder} />
        <Input aria-label={props.text.label} defaultValue={props.text.disabled} disabled />
      </div>
    );
  },

  SearchInput(props) {
    return (
      <InputGroup>
        <Search aria-hidden="true" />
        <Input
          type="search"
          aria-label={props.text.search}
          placeholder={props.text.search}
          defaultValue={props.text.query}
        />
        <InputClear label={props.text.clear} />
      </InputGroup>
    );
  },
});
