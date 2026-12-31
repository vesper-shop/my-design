import { Ellipsis } from "@lucide/solid";
import { Button } from "../button/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";
import { IconButton } from "../icon-button/icon-button";
import { defineDemos } from "../doc";
import doc from "./card.doc";

export default defineDemos(doc, {
  WithActions(props) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{props.text.title}</CardTitle>
          <CardDescription>{props.text.description}</CardDescription>
          <CardAction>
            <IconButton icon={Ellipsis} label={props.text.more} />
          </CardAction>
        </CardHeader>
        <CardContent>{props.text.content}</CardContent>
        <CardFooter>
          <Button>{props.text.run}</Button>
          <Button variant="outline">{props.text.history}</Button>
        </CardFooter>
      </Card>
    );
  },

  TextOnly(props) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{props.text.plainTitle}</CardTitle>
          <CardDescription>{props.text.plain}</CardDescription>
        </CardHeader>
      </Card>
    );
  },
});
