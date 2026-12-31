import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./select";
import { defineDemos } from "../doc";
import doc from "./select.doc";

function Period(props: {
  text: Record<"period" | "week" | "month" | "year", string>;
  disabled?: boolean;
}) {
  return (
    <Select defaultValue="week" disabled={props.disabled}>
      <SelectTrigger aria-label={props.text.period}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{props.text.week}</SelectItem>
        <SelectItem value="month">{props.text.month}</SelectItem>
        <SelectItem value="year">{props.text.year}</SelectItem>
      </SelectContent>
    </Select>
  );
}

export default defineDemos(doc, {
  Basic(props) {
    return <Period text={props.text} />;
  },

  Groups(props) {
    return (
      <Select placeholder={props.text.choose}>
        <SelectTrigger aria-label={props.text.font}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{props.text.sans}</SelectLabel>
            <SelectItem value="geist">Geist</SelectItem>
            <SelectItem value="inter">Inter</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>{props.text.serif}</SelectLabel>
            <SelectItem value="lora">Lora</SelectItem>
            <SelectItem value="source-serif">Source Serif</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    );
  },

  Disabled(props) {
    return <Period text={props.text} disabled />;
  },
});
