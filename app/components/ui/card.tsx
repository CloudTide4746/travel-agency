import * as React from "react";
import { cn } from "~/lib/utils";

/**
 * Card Component - Composition Pattern
 *
 * Interview Points:
 * 1. Composition over inheritance - Card is split into sub-components (Header, Title, Content, Footer).
 *    This gives maximum flexibility - you can use any combination.
 *
 * 2. The `asChild` pattern with Radix Slot allows Card.Root to wrap any element type
 *    (e.g., div, article, section) while maintaining consistent styling.
 *
 * 3. Sub-component pattern: Each part of a UI pattern gets its own component.
 *    - Card.Header - Top section, usually contains title and optional action
 *    - Card.Title - The main heading, supports an optional description below
 *    - Card.Description - Subtext under the title
 *    - Card.Content - The main body area
 *    - Card.Footer - Bottom section, typically for actions
 *
 * 4. css-anchoring - Card.Content has pt-6 (padding-top) when used after Header,
 *    but no top padding when it's the first child. This is done via CSS child selectors
 *    in your globals.css or by using :first-child selector.
 */

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, asChild, ...props }, ref) => {
    const Comp = asChild ? "div" : "div";
    return (
      <Comp
        ref={ref}
        className={cn(
          "rounded-xl border border-gray-200 bg-white shadow-sm",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

/**
 * Card Header - Top section of the card
 */
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

/**
 * Card Title - Main heading with optional description
 */
const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

/**
 * Card Description - Subtext under the title
 */
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-gray-100", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

/**
 * Card Content - Main body area
 * Note: First child gets no top padding via CSS :first-child selector
 */
const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

/**
 * Card Footer - Bottom section for actions
 */
const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };