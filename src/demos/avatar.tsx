import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { useDemo } from "../lib/i18n";

function ImageAndLetter() {
  const c = useDemo("avatar");
  return (
    <div className="button-row">
      <Avatar>
        <AvatarImage src="/avatar.webp" alt="" />
        <AvatarFallback>P</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>{c.name.slice(0, 1)}</AvatarFallback>
      </Avatar>
    </div>
  );
}

function Sizes() {
  const c = useDemo("avatar");
  return (
    <div className="button-row">
      {(["sm", "default", "lg"] as const).map((size) => (
        <Avatar key={size} size={size}>
          <AvatarFallback>{c.name.slice(0, 1)}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}

export default [ImageAndLetter, Sizes];
