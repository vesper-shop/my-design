import { Kbd } from "../components/ui/kbd";
import { useDemo } from "../lib/i18n";

function Shortcuts() {
  const c = useDemo("kbd");
  return (
    <div className="stack">
      {[
        { label: c.search, keys: ["⌘", "K"] },
        { label: c.save, keys: ["⌘", "S"] },
        { label: c.close, keys: ["Esc"] },
      ].map(({ label, keys }) => (
        <div className="split-row" key={label}>
          {label}
          <span className="button-row">
            {keys.map((key) => (
              <Kbd key={key}>{key}</Kbd>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

export default [Shortcuts];
