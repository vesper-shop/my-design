import { Avatar, AvatarFallback, AvatarImage } from "./avatar";
import { defineDemos } from "../doc";
import doc from "./avatar.doc";

const sizes: ("sm" | "default" | "lg")[] = ["sm", "default", "lg"];

export default defineDemos(doc, {
  ImageAndLetter(props) {
    return (
      <div class="button-row">
        <Avatar>
          <AvatarImage src="/avatar.webp" alt="" />
          <AvatarFallback>P</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>{props.text.name.slice(0, 1)}</AvatarFallback>
        </Avatar>
      </div>
    );
  },

  Sizes(props) {
    return (
      <div class="button-row">
        {sizes.map((size) => (
          <Avatar size={size}>
            <AvatarFallback>{props.text.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
        ))}
      </div>
    );
  },
});
