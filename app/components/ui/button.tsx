import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "~/lib/utils";

/**
 * Button Component with Multiple Variants
 *
 * Interview Points:
 * 1. class-variance-authority (CVA) - A library for managing component variants.
 *    Instead of writing complex conditional class logic, you define variants declaratively.
 *
 * 2. CVA Pattern:
 *    - variants: Define each dimension of variation (appearance, size, etc.)
 *    - defaultVariants: Set defaults
 *    - compoundVariants: Handle special combinations
 *
 * 3. This Button supports: default, destructive, outline, secondary, ghost, link variants
 *    and: default, sm, lg, icon sizes
 *
 * 4. The "asChild" prop uses Radix UI's Slot pattern - it renders the underlying element
 *    but passes all props/classes to the child. This lets you wrap custom elements
 *    while keeping the button's styling.
 */
const buttonVariants = cva(
  // Base classes - applied to all buttons
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-100 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary-100 text-white shadow hover:bg-primary-500",
        destructive: "bg-red-500 text-white shadow-sm hover:bg-red-100",
        outline: "border border-gray-200 bg-white shadow-sm hover:bg-light-200",
        secondary: "bg-light-300 text-dark-100 shadow-sm hover:bg-light-400",
        ghost: "hover:bg-light-200",
        link: "text-primary-100 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };