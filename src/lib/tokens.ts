import { useEffect, useState } from "react";
import { useLocale } from "./i18n";

// The build shortens 100ms to .1s, so durations and rem sizes are shown in ms and px.
export function formatTokenValue(value: string) {
  const match = value.match(/^(\d*\.?\d+)(rem|s)$/);
  if (!match) return value;
  const [, amount, unit] = match;
  return unit === "rem" ? `${Number(amount) * 16}px` : `${Number(amount) * 1000}ms`;
}

export function useTokenValues(dark: boolean) {
  const locale = useLocale();
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const update = () => {
      const computed = getComputedStyle(document.documentElement);
      const next: Record<string, string> = {};
      for (let index = 0; index < computed.length; index++) {
        const name = computed.item(index);
        if (/^--(color|font|radius|shadow|duration|text|leading|weight)-/.test(name))
          next[name] = formatTokenValue(computed.getPropertyValue(name).trim());
      }
      setValues(next);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [dark, locale]);
  return values;
}
