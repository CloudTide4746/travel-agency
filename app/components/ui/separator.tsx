import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "~/lib/utils";

/**
 * Separator Component - Visual Divider
 *
 * Interview Points:
 * 1. Radix UI Separator primitive for accessible horizontal/vertical dividers
 *
 * 2. Orientation flexibility:
 *    - horizontal (default) - creates a horizontal line
 *    - vertical - creates a vertical line for side-by-side layouts
 *
 * 3. Decorative vs Semantic:
 *    - visual-only: just adds space and style
 *    - semantic: separates content sections (use role="separator")
 *
 * 4. Tailwind styling for borders:
 *    - border-gray-200 for light gray
 *    - Can use h-px for thin lines or h-[1px] for precise control
 */

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
  <SeparatorPrimitive.Root
    ref={ref}
    decorative={decorative}
    orientation={orientation}
    className={cn(
      "shrink-0 bg-gray-200",
      orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
      className
    )}
    {...props}
  />
));
Separator.displayName = SeparatorPrimitive.Root.displayName;

export { Separator };