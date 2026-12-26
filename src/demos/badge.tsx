import { Check, LockKeyhole } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { useDemo } from "../lib/i18n";

function Variants() {
  const c = useDemo("badge");
  return (
    <div className="button-row">
      <Badge variant="default">{c.new}</Badge>
      <Badge>{c.archived}</Badge>
      <Badge variant="outline">{c.draft}</Badge>
      <Badge variant="success">{c.published}</Badge>
      <Badge variant="warning">{c.pending}</Badge>
      <Badge variant="destructive">{c.failed}</Badge>
    </div>
  );
}

function WithIcon() {
  const c = useDemo("badge");
  return (
    <div className="button-row">
      <Badge variant="success">
        <Check aria-hidden="true" />
        {c.published}
      </Badge>
      <Badge variant="outline">
        <LockKeyhole aria-hidden="true" />
        {c.locked}
      </Badge>
    </div>
  );
}

export default [Variants, WithIcon];
