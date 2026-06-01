import { Badge } from "~/components/ui/badge";

/**
 * StatusBadge Component - Semantic Badge Pattern
 *
 * Interview Points:
 * 1. Semantic naming: Uses "status" type instead of color names
 *    - "active" instead of "green"
 *    - "pending" instead of "yellow"
 *    This makes the code more maintainable.
 *
 * 2. Icon integration: Can display icons alongside text for visual recognition
 *
 * 3. Extensible pattern: Easy to add new statuses without modifying the component
 *    - Add new cases to the switch statement
 *    - Types are defined, making it type-safe
 *
 * 4. Use case: Customer status, booking status, payment status
 */

type StatusType = "active" | "inactive" | "pending" | "completed" | "cancelled";

interface StatusBadgeProps {
  status: StatusType;
  showIcon?: boolean;
  className?: string;
}

const statusConfig: Record<
  StatusType,
  { label: string; variant: "success" | "secondary" | "warning" | "default" | "destructive" }
> = {
  active: { label: "Active", variant: "success" },
  inactive: { label: "Inactive", variant: "secondary" },
  pending: { label: "Pending", variant: "warning" },
  completed: { label: "Completed", variant: "default" },
  cancelled: { label: "Cancelled", variant: "destructive" },
};

/**
 * StatusBadge - Displays status with semantic colors
 *
 * @param status - The status type
 * @param showIcon - Whether to show an icon (not implemented yet)
 * @param className - Additional CSS classes
 */
export function StatusBadge({ status, showIcon = false, className }: StatusBadgeProps) {
  const config = statusConfig[status] ?? statusConfig.pending;

  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  );
}

/**
 * CustomerCategoryBadge - For customer tier/category display
 *
 * Interview Point: This extends the pattern by using derived values
 * (based on spending) rather than direct status props
 */
type CustomerTier = "standard" | "premium" | "vip";

interface CustomerCategoryBadgeProps {
  totalSpent: number;
  totalBookings: number;
}

export function CustomerCategoryBadge({ totalSpent, totalBookings }: CustomerCategoryBadgeProps) {
  let tier: CustomerTier;

  if (totalSpent >= 10000 || totalBookings >= 10) {
    tier = "vip";
  } else if (totalSpent >= 5000 || totalBookings >= 5) {
    tier = "premium";
  } else {
    tier = "standard";
  }

  const tierConfig = {
    standard: { label: "Standard", variant: "secondary" as const },
    premium: { label: "Premium", variant: "warning" as const },
    vip: { label: "VIP", variant: "default" as const },
  };

  const config = tierConfig[tier];

  return (
    <Badge variant={config.variant}>
      {config.label}
    </Badge>
  );
}