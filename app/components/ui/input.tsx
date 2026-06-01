import * as React from "react";
import { cn } from "~/lib/utils";

/**
 * Input Component - Form Input Field
 *
 * Interview Points:
 * 1. Controlled vs Uncontrolled components
 *    - This component can work in both modes via ref forwarding
 *    - forwardRef allows parent to get DOM ref for focus/selection
 *
 * 2. Styling best practices:
 *    - Consistent height via h-10 (40px)
 *    - Focus states: ring-2 ring-primary-100 ring-offset-2
 *    - Disabled state: cursor-not-allowed, opacity-50
 *    - Error state can be added with conditional classes
 *
 * 3. Tailwind form plugin:
 *    - The appearance-none class disables native styling
 *    - This gives you full control over the look
 *
 * 4. Pattern: Extend this for specialized inputs (SearchInput, PasswordInput, etc.)
 */

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-100 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red-500 focus-visible:ring-red-500",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };