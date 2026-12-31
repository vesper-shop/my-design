import { For, omit } from "solid-js";
import {
  Pagination as PaginationPrimitive,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  type PaginationState,
  type PaginationOptions,
} from "@ui-sdk/solid/pagination";
import { ChevronLeft, ChevronRight } from "@lucide/solid";
import type { ElementProps } from "../part";
import "./pagination.css";

export function Pagination(
  props: ElementProps<"nav", PaginationState, PaginationOptions> & {
    previousLabel: string;
    nextLabel: string;
  },
) {
  return (
    <PaginationPrimitive {...omit(props, "previousLabel", "nextLabel")}>
      <PaginationList>
        {(state) => (
          <>
            <PaginationItem>
              <PaginationPrevious aria-label={props.previousLabel}>
                <ChevronLeft aria-hidden="true" />
              </PaginationPrevious>
            </PaginationItem>
            <For each={state.items}>
              {(item) => (
                <PaginationItem>
                  {item === "ellipsis-start" || item === "ellipsis-end" ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink page={item} />
                  )}
                </PaginationItem>
              )}
            </For>
            <PaginationItem>
              <PaginationNext aria-label={props.nextLabel}>
                <ChevronRight aria-hidden="true" />
              </PaginationNext>
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </PaginationPrimitive>
  );
}
