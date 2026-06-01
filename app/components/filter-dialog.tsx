import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { Separator } from "~/components/ui/separator";
import { cn } from "~/lib/utils";

/**
 * FilterDialog Component - Advanced Filter Pattern
 *
 * Interview Points:
 * 1. Compound Pattern with Dialog:
 *    - Wraps shadcn Dialog components
 *    - Specialized for filter UI
 *
 * 2. Controlled vs Uncontrolled:
 *    - Uses controlled state (filterValues)
 *    - Parent passes initial values and onApply callback
 *    - Can reset by comparing to initial values
 *
 * 3. Composition for Reusability:
 *    - FilterSection for grouping related filters
 *    - FilterField for label + input pairs
 *    - Easy to add new filter types
 *
 * 4. Form State Management:
 *    - Single state object for all filters
 *    - Partial updates via spread operator
 *    - Type-safe with FilterValues interface
 *
 * 5. Apply/Cancel Pattern:
 *    - onApply: Called with filter values when user confirms
 *    - onReset: Clears filters to default state
 *    - Dialog manages open/close internally
 */

export interface CustomerFilters {
  search?: string;
  country?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

interface FilterFieldProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

function FilterField({ label, children, className }: FilterFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label className="text-sm font-medium">{label}</Label>
      {children}
    </div>
  );
}

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

function FilterSection({ title, children, className }: FilterSectionProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <h4 className="text-sm font-semibold text-dark-100">{title}</h4>
      {children}
    </div>
  );
}

interface FilterDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (filters: CustomerFilters) => void;
  onReset: () => void;
  initialValues?: CustomerFilters;
  children?: React.ReactNode; // For custom filter content
}

// Helper components for common filter patterns
function SearchFilter({ value, onChange, placeholder = "Search..." }: {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <Input
      placeholder={placeholder}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

function SelectFilter({ value, onChange, options, placeholder = "Select..." }: {
  value?: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/**
 * FilterDialog - A reusable dialog for filtering data
 *
 * @param open - Whether the dialog is open
 * @param onOpenChange - Callback when dialog open state changes
 * @param onApply - Callback with filter values when user applies
 * @param onReset - Callback to reset filters
 * @param initialValues - Initial filter values
 *
 * Usage:
 * ```tsx
 * <FilterDialog
 *   open={filterOpen}
 *   onOpenChange={setFilterOpen}
 *   onApply={handleFilterApply}
 *   onReset={handleFilterReset}
 * >
 *   <SearchFilter value={filters.search} onChange={(v) => setFilters(f => ({...f, search: v}))} />
 *   <SelectFilter value={filters.status} onChange={(v) => setFilters(f => ({...f, status: v}))} options={statusOptions} />
 * </FilterDialog>
 * ```
 */
export function FilterDialog({
  open,
  onOpenChange,
  onApply,
  onReset,
  initialValues,
  children,
}: FilterDialogProps) {
  const [localFilters, setLocalFilters] = useState<CustomerFilters>(initialValues ?? {});

  const handleApply = () => {
    onApply(localFilters);
    onOpenChange(false);
  };

  const handleReset = () => {
    setLocalFilters({});
    onReset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filters</DialogTitle>
          <DialogDescription>
            Refine your search with filters below
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {children ?? (
            <p className="text-sm text-gray-100">No filters available</p>
          )}
        </div>

        <Separator />

        <DialogFooter className="flex-row gap-2 sm:gap-0">
          <Button variant="outline" onClick={handleReset} className="flex-1">
            Reset
          </Button>
          <Button onClick={handleApply} className="flex-1">
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Export helper components for use in children prop
export { FilterField, FilterSection, SearchFilter, SelectFilter };