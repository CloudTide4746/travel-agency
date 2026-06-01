import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "~/lib/utils";

/**
 * Badge Component - Status Indicators
 *
 * Interview Points:
 * 1. Badges are used to display status, count, or category information.
 *
 * 2. CVA for simple variants - Here we only have variant, no size.
 *    This is the simplest form of CVA usage.
 *
 * 3. Common badge patterns:
 *    - default: Neutral/secondary status
 *    - success: Completed/Active status (green)
 *    - warning: Pending/Warning status (yellow)
 *    - destructive: Error/Cancelled status (red)
 *    - outline: Subtle/Info status
 *
 * 4. Tailwind color approach:
 *    - bg-{color}-100 for light background
 *    - text-{color}-700 for dark text (higher contrast for readability)
 *    - border-transparent for clean edges
 *    - ring-{color}-300/20 for subtle ring effects
 */

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary-100 text-white",
        secondary: "border-transparent bg-light-300 text-dark-100",
        success: "border-transparent bg-success-50 text-success-700",
        warning: "border-transparent bg-yellow-100 text-yellow-800",
        destructive: "border-transparent bg-red-50 text-red-500",
        outline: "text-gray-700 border-gray-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };