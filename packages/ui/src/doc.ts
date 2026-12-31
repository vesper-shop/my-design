import type { Component } from "solid-js";

type Locale = "en" | "zh";
type Text = Record<Locale, string>;

/** The text of a demo: strings, in lists and groups. */
export type DemoText = string | number | DemoText[] | { [key: string]: DemoText };

/** What the site and its Markdown say about a component. Both languages need the same shape. */
export interface ComponentDoc<Example extends string, Demo extends DemoText> {
  id: string;
  name: string;
  /** Other names people search for, in both languages. */
  keywords: string[];
  group: "actions" | "forms" | "feedback" | "display" | "navigation";
  /** The page of the UI SDK primitive it is built on. */
  primitive: string | null;
  description: Text;
  usage: string;
  props: { name: string; type: string; default?: string; text: Text }[];
  examples: Record<Example, Text>;
  demo: { en: Demo; zh: NoInfer<Demo> };
}

export function defineDoc<Example extends string, Demo extends DemoText>(
  doc: ComponentDoc<Example, Demo>,
) {
  return doc;
}

/** One demo for each example of the doc, with its text. */
export function defineDemos<Example extends string, Demo extends DemoText>(
  _doc: ComponentDoc<Example, Demo>,
  demos: Record<NoInfer<Example>, Component<{ text: NoInfer<Demo>; locale: Locale }>>,
) {
  return demos;
}
