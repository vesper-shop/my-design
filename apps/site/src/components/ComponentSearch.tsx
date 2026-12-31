import { onSettled, Show } from "solid-js";
import { Search } from "@lucide/solid";
import { Input, InputClear, InputGroup } from "@my-design/ui/input";
import { Kbd } from "@my-design/ui/kbd";
import { components, locale } from "../lib/i18n";
import { pagePath } from "../lib/metadata";
import { matches, query, setQuery } from "../lib/search";

export function ComponentSearch() {
  let form: HTMLFormElement | null = null;
  const labels = () => components().labels;
  onSettled(() => {
    const focusField = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof Element &&
        event.target.closest("input, textarea, [contenteditable]") !== null;
      if (event.key !== "/" || typing) return;
      event.preventDefault();
      form?.querySelector("input")?.focus();
    };
    addEventListener("keydown", focusField);
    return () => removeEventListener("keydown", focusField);
  });
  return (
    <form
      class="component-search"
      role="search"
      ref={(element) => {
        form = element;
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const text = query().trim().toLowerCase();
        const found = matches();
        const named = found.filter(({ name }) => name.toLowerCase().startsWith(text));
        const [first] = [...named, ...found];
        if (text && first) location.assign(pagePath(locale(), `components/${first.id}`));
      }}
    >
      <InputGroup>
        <Search class="muted" aria-hidden="true" />
        <Input
          aria-label={labels().search}
          placeholder={labels().search}
          autocomplete="off"
          value={query()}
          onValueChange={setQuery}
        />
        <InputClear label={labels().clear} />
        <Show when={!query()}>
          <Kbd aria-hidden="true">/</Kbd>
        </Show>
      </InputGroup>
    </form>
  );
}
