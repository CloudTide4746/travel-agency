import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "~/lib/utils";

/**
 * Label Component - Accessible Form Labels
 *
 * Interview Points:
 * 1. Radix UI Primitive - This uses @radix-ui/react-label, an unstyled, accessible
 *    label component that properly associates with form controls.
 *
 * 2. Accessibility (a11y) is built-in:
 *    - htmlFor attribute connects to input id
 *    - Works with screen readers
 *    - Proper focus management
 *
 * 3. Radix UI Philosophy:
 *    - Unstyled by default - you add your own styling
 *    - WAI-ARIA compliant out of the box
 *    - Keyboard navigation handled automatically
 *    - SSR compatible
 *
 * 4. Compound component pattern (optional variant):
 *    Sometimes you might see Label.Root, Label.Text pattern in more complex components
 */

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    )}
    {...props}
  />
));
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };