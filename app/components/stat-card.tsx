import { Card, CardContent } from "~/components/ui/card";
import { cn } from "~/lib/utils";
import type { LucideIcon } from "lucide-react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

/**
 * StatCard Component - Dashboard Stats Display
 *
 * Interview Points:
 * 1. Composition Pattern:
 *    - StatCard wraps shadcn Card
 *    - Sub-components for different parts (Icon, Trend)
 *    - Clean API with typed props
 *
 * 2. Trend Calculation Pattern:
 *    - Accepts trend data (percentage, direction)
 *    - Visual indicators for up/down/neutral
 *    - Color-coded based on direction
 *
 * 3. Icon Integration:
 *    - Uses lucide-react for consistent iconography
 *    - Flexible icon prop (any LucideIcon)
 *    - Icon is purely presentational
 *
 * 4. Extensible Design:
 *    - Easy to add more stats
 *    - Consistent styling across dashboard
 *    - Type-safe props
 *
 * 5. Accessibility:
 *    - Trend uses aria-label for screen readers
 *    - Color alone doesn't convey meaning (icon + text)
 */

interface TrendData {
  value: number;
  direction: "up" | "down" | "neutral";
}

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: TrendData;
  icon: LucideIcon;
  iconColor?: string;
  className?: string;
}

/**
 * StatCard - Displays a single metric with trend information
 *
 * @param title - The metric label
 * @param value - The metric value (formatted string or number)
 * @param trend - Optional trend data { value: percentage, direction: "up" | "down" | "neutral" }
 * @param icon - Lucide icon component
 * @param iconColor - Optional CSS color for the icon
 */
export function StatCard({
  title,
  value,
  trend,
  icon: Icon,
  iconColor = "text-primary-100",
  className,
}: StatCardProps) {
  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend.direction) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-success-500" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-100" />;
    }
  };

  const getTrendColor = () => {
    if (!trend) return "";
    switch (trend.direction) {
      case "up":
        return "text-success-500";
      case "down":
        return "text-red-500";
      default:
        return "text-gray-100";
    }
  };

  return (
    <Card className={cn("stats-card", className)}>
      <CardContent className="flex flex-col gap-4">
        {/* Header with Icon */}
        <div className="flex items-center justify-between">
          <div className={cn("rounded-full bg-light-100 p-2", iconColor)}>
            <Icon className="h-5 w-5" />
          </div>
          {trend && (
            <div
              className={cn("flex items-center gap-1 text-sm", getTrendColor())}
              aria-label={`${trend.direction === "up" ? "Increased" : trend.direction === "down" ? "Decreased" : "No change"} by ${trend.value}%`}
            >
              {getTrendIcon()}
              <span className="font-medium">{trend.value}%</span>
            </div>
          )}
        </div>

        {/* Value and Title */}
        <div className="flex flex-col gap-1">
          <p className="text-2xl font-bold text-dark-100">{value}</p>
          <p className="text-sm text-gray-100">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * StatsCardGroup - Grid of StatCards
 *
 * Interview Point: This shows composition at a higher level.
 * A container component that manages layout of multiple StatCards.
 */
interface StatsCardGroupProps {
  children: React.ReactNode;
  className?: string;
  columns?: 2 | 3 | 4;
}

export function StatsCardGroup({
  children,
  className,
  columns = 4,
}: StatsCardGroupProps) {
  const gridClasses = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-6", gridClasses[columns], className)}>
      {children}
    </div>
  );
}