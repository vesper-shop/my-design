import { For } from "solid-js";
import { Card, CardTitle } from "../card/card";
import { Carousel, CarouselItem } from "./carousel";
import { defineDemos } from "../doc";
import doc from "./carousel.doc";

export default defineDemos(doc, {
  Slides(props) {
    return (
      <Carousel
        aria-label={props.text.label}
        aria-roledescription={props.text.carousel}
        previousLabel={props.text.previous}
        nextLabel={props.text.next}
      >
        <For each={props.text.slides}>
          {(slide) => (
            <CarouselItem aria-label={slide} aria-roledescription={props.text.slide}>
              <Card>
                <CardTitle>{slide}</CardTitle>
              </Card>
            </CarouselItem>
          )}
        </For>
      </Carousel>
    );
  },
});
