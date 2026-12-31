import { configure } from "@solidjs/testing-library";
import { flush } from "solid-js";

// Solid applies writes in a microtask. Tests read the page right after an event.
configure({
  eventWrapper: (run) => {
    const result = run();
    flush();
    return result;
  },
});
