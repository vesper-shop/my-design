import { ArrowRight, Download, LockKeyhole } from "@lucide/solid";
import { Button } from "./button";
import { Spinner } from "../spinner/spinner";
import { defineDemos } from "../doc";
import doc from "./button.doc";

export default defineDemos(doc, {
  Variants(props) {
    return (
      <div class="button-row">
        <Button>{props.text.save}</Button>
        <Button variant="secondary">{props.text.preview}</Button>
        <Button variant="outline">{props.text.cancel}</Button>
        <Button variant="ghost">{props.text.skip}</Button>
        <Button variant="destructive">{props.text.delete}</Button>
        <Button variant="link">{props.text.more}</Button>
      </div>
    );
  },

  Sizes(props) {
    return (
      <div class="button-row">
        <Button size="sm">{props.text.save}</Button>
        <Button>{props.text.save}</Button>
        <Button size="lg">{props.text.save}</Button>
      </div>
    );
  },

  WithIcon(props) {
    return (
      <div class="button-row">
        <Button variant="outline">
          <Download aria-hidden="true" />
          {props.text.download}
        </Button>
        <Button>
          {props.text.next}
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    );
  },

  States(props) {
    return (
      <div class="button-row">
        <Button variant="outline" disabled>
          <LockKeyhole aria-hidden="true" />
          {props.text.locked}
        </Button>
        <Button
          onClick={() => new Promise((resolve) => setTimeout(resolve, 1500))}
          pendingAnnouncement={props.text.publishing}
        >
          {(state) =>
            state.pending ? (
              <>
                <Spinner />
                {props.text.publishing}
              </>
            ) : (
              props.text.publish
            )
          }
        </Button>
      </div>
    );
  },
});
