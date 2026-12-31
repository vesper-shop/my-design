import { omit } from "solid-js";
import {
  Carousel as CarouselPrimitive,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
  type CarouselState,
  type CarouselOptions,
} from "@ui-sdk/solid/carousel";
import { ArrowLeft, ArrowRight } from "@lucide/solid";
import { IconButton } from "../icon-button/icon-button";
import type { ContentProps } from "../part";
import "./carousel.css";

export { CarouselItem } from "@ui-sdk/solid/carousel";

export function Carousel(
  props: ContentProps<"div", CarouselState, CarouselOptions> & {
    previousLabel: string;
    nextLabel: string;
  },
) {
  return (
    <CarouselPrimitive {...omit(props, "children", "previousLabel", "nextLabel")}>
      <CarouselViewport>
        <CarouselContent>{props.children}</CarouselContent>
      </CarouselViewport>
      <div data-slot="carousel-controls">
        <CarouselPrevious
          render={(part) => <IconButton icon={ArrowLeft} label={props.previousLabel} {...part} />}
        />
        <CarouselNext
          render={(part) => <IconButton icon={ArrowRight} label={props.nextLabel} {...part} />}
        />
      </div>
    </CarouselPrimitive>
  );
}
