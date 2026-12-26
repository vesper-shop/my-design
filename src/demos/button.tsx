import { ArrowRight, Download, LockKeyhole } from "lucide-react";
import { Button } from "../components/ui/button";
import { Spinner } from "../components/ui/spinner";
import { useDemo } from "../lib/i18n";

function Variants() {
  const c = useDemo("button");
  return (
    <div className="button-row">
      <Button>{c.save}</Button>
      <Button variant="secondary">{c.preview}</Button>
      <Button variant="outline">{c.cancel}</Button>
      <Button variant="ghost">{c.skip}</Button>
      <Button variant="destructive">{c.delete}</Button>
      <Button variant="link">{c.more}</Button>
    </div>
  );
}

function Sizes() {
  const c = useDemo("button");
  return (
    <div className="button-row">
      <Button size="sm">{c.save}</Button>
      <Button>{c.save}</Button>
      <Button size="lg">{c.save}</Button>
    </div>
  );
}

function WithIcon() {
  const c = useDemo("button");
  return (
    <div className="button-row">
      <Button variant="outline">
        <Download aria-hidden="true" />
        {c.download}
      </Button>
      <Button>
        {c.next}
        <ArrowRight aria-hidden="true" />
      </Button>
    </div>
  );
}

function States() {
  const c = useDemo("button");
  return (
    <div className="button-row">
      <Button variant="outline" disabled>
        <LockKeyhole aria-hidden="true" />
        {c.locked}
      </Button>
      <Button
        onClick={() => new Promise((resolve) => setTimeout(resolve, 1500))}
        pendingAnnouncement={c.publishing}
      >
        {({ pending }) =>
          pending ? (
            <>
              <Spinner />
              {c.publishing}
            </>
          ) : (
            c.publish
          )
        }
      </Button>
    </div>
  );
}

export default [Variants, Sizes, WithIcon, States];
