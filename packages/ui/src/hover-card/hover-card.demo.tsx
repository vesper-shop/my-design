import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";
import { defineDemos } from "../doc";
import doc from "./hover-card.doc";

export default defineDemos(doc, {
  Link(props) {
    return (
      <p>
        {props.text.before}{" "}
        <HoverCard>
          <HoverCardTrigger href="#">{props.text.link}</HoverCardTrigger>
          <HoverCardContent>
            <p class="card-title">{props.text.title}</p>
            <p class="small">{props.text.text}</p>
            <p class="meta">{props.text.meta}</p>
          </HoverCardContent>
        </HoverCard>
      </p>
    );
  },
});
