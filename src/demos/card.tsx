import { Ellipsis } from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { IconButton } from "../components/ui/icon-button";
import { useDemo } from "../lib/i18n";

function WithActions() {
  const c = useDemo("card");
  return (
    <Card>
      <CardHeader>
        <CardTitle>{c.title}</CardTitle>
        <CardDescription>{c.description}</CardDescription>
        <CardAction>
          <IconButton icon={Ellipsis} label={c.more} />
        </CardAction>
      </CardHeader>
      <CardContent>{c.content}</CardContent>
      <CardFooter>
        <Button>{c.run}</Button>
        <Button variant="outline">{c.history}</Button>
      </CardFooter>
    </Card>
  );
}

function TextOnly() {
  const c = useDemo("card");
  return (
    <Card>
      <CardHeader>
        <CardTitle>{c.plainTitle}</CardTitle>
        <CardDescription>{c.plain}</CardDescription>
      </CardHeader>
    </Card>
  );
}

export default [WithActions, TextOnly];
