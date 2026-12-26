import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useDemo } from "../lib/i18n";

function Period({ disabled = false }: { disabled?: boolean }) {
  const c = useDemo("select");
  return (
    <Select defaultValue="week" disabled={disabled}>
      <SelectTrigger aria-label={c.period}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{c.week}</SelectItem>
        <SelectItem value="month">{c.month}</SelectItem>
        <SelectItem value="year">{c.year}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Basic() {
  return <Period />;
}

function Groups() {
  const c = useDemo("select");
  return (
    <Select placeholder={c.choose}>
      <SelectTrigger aria-label={c.font}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{c.sans}</SelectLabel>
          <SelectItem value="geist">Geist</SelectItem>
          <SelectItem value="inter">Inter</SelectItem>
        </SelectGroup>
        <SelectGroup>
          <SelectLabel>{c.serif}</SelectLabel>
          <SelectItem value="lora">Lora</SelectItem>
          <SelectItem value="source-serif">Source Serif</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function Disabled() {
  return <Period disabled />;
}

export default [Basic, Groups, Disabled];
