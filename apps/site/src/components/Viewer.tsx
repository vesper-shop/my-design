import { Show } from "solid-js";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@lucide/solid";
import { Button } from "@my-design/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogTitle } from "@my-design/ui/dialog";
import { IconButton } from "@my-design/ui/icon-button";
import { content } from "../lib/i18n";

export type Picture = {
  id: string;
  src: string;
  title: string;
  alt: string;
  width: number;
  height: number;
};

/** One picture of a set at full size, stepping with the arrow keys. */
export function Viewer(props: {
  pictures: Picture[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  const index = () => props.pictures.findIndex(({ id }) => id === props.selected);
  const move = (step: number) => {
    const { length } = props.pictures;
    props.onSelect(props.pictures[(index() + step + length) % length].id);
  };
  return (
    <Dialog open={props.selected !== null} onOpenChange={(open) => !open && props.onSelect(null)}>
      <DialogContent
        class="viewer"
        closeLabel={content().labels.close}
        onKeyDown={({ key }) => {
          if (key === "ArrowLeft") move(-1);
          if (key === "ArrowRight") move(1);
        }}
      >
        <Show when={props.pictures[index()]}>
          {(picture) => (
            <>
              <DialogTitle>{picture().title}</DialogTitle>
              <img
                src={picture().src}
                alt={picture().alt}
                width={picture().width}
                height={picture().height}
              />
              <DialogFooter>
                <span class="meta">
                  {index() + 1} / {props.pictures.length}
                </span>
                <IconButton
                  icon={ArrowLeft}
                  label={content().labels.previous}
                  onClick={() => move(-1)}
                />
                <IconButton
                  icon={ArrowRight}
                  label={content().labels.next}
                  onClick={() => move(1)}
                />
                <Button
                  variant="outline"
                  render={(part) => (
                    <a {...part} href={picture().src} target="_blank" rel="noreferrer" />
                  )}
                >
                  {content().labels.openImage}
                  <ArrowUpRight aria-hidden="true" />
                </Button>
              </DialogFooter>
            </>
          )}
        </Show>
      </DialogContent>
    </Dialog>
  );
}
