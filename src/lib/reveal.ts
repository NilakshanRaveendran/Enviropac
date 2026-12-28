import type { CSSProperties } from "react";

type Variant = "up" | "left" | "right" | "scale" | "rush";

/** Props that make an element animate in on scroll. `i` staggers siblings. */
export function reveal(variant: Variant = "up", i = 0) {
  return {
    "data-reveal": variant,
    style: { "--i": i } as CSSProperties,
  };
}
