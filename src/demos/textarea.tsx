import { Textarea } from "../components/ui/textarea";
import { useDemo } from "../lib/i18n";

function Fixed() {
  const c = useDemo("textarea");
  return <Textarea aria-label={c.label} rows={3} placeholder={c.placeholder} />;
}

function Growing() {
  const c = useDemo("textarea");
  return <Textarea aria-label={c.label} autoResize rows={2} defaultValue={c.text} key={c.text} />;
}

export default [Fixed, Growing];
