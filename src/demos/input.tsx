import { Search } from "lucide-react";
import { Input, InputClear, InputGroup } from "../components/ui/input";
import { useDemo } from "../lib/i18n";

function States() {
  const c = useDemo("input");
  return (
    <div className="stack">
      <Input aria-label={c.label} placeholder={c.placeholder} />
      <Input aria-label={c.label} defaultValue={c.disabled} disabled />
    </div>
  );
}

function SearchInput() {
  const c = useDemo("input");
  return (
    <InputGroup>
      <Search aria-hidden="true" />
      <Input type="search" aria-label={c.search} placeholder={c.search} defaultValue={c.query} />
      <InputClear label={c.clear} />
    </InputGroup>
  );
}

export default [States, SearchInput];
