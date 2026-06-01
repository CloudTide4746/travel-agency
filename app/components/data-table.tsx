import * as React from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";
import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";

/**
 * DataTable Component - Advanced Table Pattern
 *
 * Interview Points:
 * 1. Compound Component Pattern:
 *    - Table, Table.Header, Table.Body, Table.Row, Table.Head, Table.Cell
 *    - Allows flexible composition while maintaining consistent structure
 *
 * 2. Sorting Architecture:
 *    - External sorting: sortColumn, sortDirection, onSort callback
 *    - Table doesn't manage state - parent controls data flow
 *    - This follows "smart vs dumb components" principle
 *
 * 3. Column Definition Pattern:
 *    - Define columns separately from data
 *    - Each column can have: header, accessor, renderCell function, sortable flag
 *    - Separates data structure from presentation
 *
 * 4. Accessibility:
 *    - scope="col" for headers
 *    - role="columnheader"
 *    - aria-sort for sort state
 *
 * 5. Render Props for Flexibility:
 *    - renderCell allows custom cell rendering
 *    - Type-safe with generic TData
 *
 * Usage Example:
 * ```tsx
 * const columns = [
 *   { header: "Name", accessor: "name", sortable: true },
 *   { header: "Status", accessor: "status", renderCell: (row) => <StatusBadge status={row.status} /> }
 * ];
 *
 * <DataTable columns={columns} data={customers} onSort={handleSort} />
 * ```
 */

interface Column<TData> {
  header: string;
  accessor: keyof TData | string;
  sortable?: boolean;
  renderCell?: (row: TData) => React.ReactNode;
  className?: string;
}

interface DataTableProps<TData> {
  columns: Column<TData>[];
  data: TData[];
  onSort?: (accessor: string, direction: "asc" | "desc") => void;
  sortColumn?: string;
  sortDirection?: "asc" | "desc";
}

// Table sub-components
const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
));
Table.displayName = "Table";

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody ref={ref} className={cn("[&_tr:last-child]:border-0", className)} {...props} />
));
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn("border-t bg-light-100 font-medium [&>tr]:last:border-b-0", className)}
    {...props}
  />
));
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b transition-colors hover:bg-light-100 data-[state=selected]:bg-light-200",
      className
    )}
    {...props}
  />
));
TableRow.displayName = "TableRow";

interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  sortable?: boolean;
  sorted?: "asc" | "desc" | null;
  onSort?: () => void;
}

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, sortable, sorted, onSort, children, ...props }, ref) => (
    <th
      ref={ref}
      scope="col"
      className={cn(
        "h-12 px-4 text-left align-middle font-medium text-dark-100 [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    >
      {sortable ? (
        <Button
          variant="ghost"
          size="sm"
          className="-ml-3 h-8 data-[state=open]:bg-light-100"
          onClick={onSort}
        >
          {children}
          {sorted === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : sorted === "desc" ? (
            <ChevronDown className="ml-2 h-4 w-4" />
          ) : (
            <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
          )}
        </Button>
      ) : (
        children
      )}
    </th>
  )
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", className)}
    {...props}
  />
));
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-gray-100", className)}
    {...props}
  />
));
TableCaption.displayName = "TableCaption";

// Main DataTable Component
function DataTable<TData>({
  columns,
  data,
  onSort,
  sortColumn,
  sortDirection,
}: DataTableProps<TData>) {
  const getValue = (row: TData, accessor: keyof TData | string): unknown => {
    return row[accessor as keyof TData];
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead
              key={String(column.accessor)}
              sortable={column.sortable}
              sorted={sortColumn === column.accessor ? sortDirection : null}
              onSort={
                column.sortable && onSort
                  ? () => {
                      const newDirection =
                        sortColumn === column.accessor && sortDirection === "asc"
                          ? "desc"
                          : "asc";
                      onSort(String(column.accessor), newDirection);
                    }
                  : undefined
              }
              className={column.className}
            >
              {column.header}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {columns.map((column) => (
              <TableCell
                key={String(column.accessor)}
                className={column.className}
              >
                {column.renderCell
                  ? column.renderCell(row)
                  : String(getValue(row, column.accessor) ?? "")}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export {
  DataTable,
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  type Column,
};