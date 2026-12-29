"use client";

import { Skeleton } from "@heroui/react";
import { SearchX } from "lucide-react";
import EmptyState from "@/components/ui/empty-state";
import ErrorState from "@/components/ui/error-state";
import PageButtons from "@/components/ui/page-buttons";

/**
 * A table on wide screens and a stack of cards on phones.
 * columns: [{ label, render(row), className }]. The first one names the row.
 */
export default function DataTable({ label, list, columns, empty }) {
  const { data: rows, meta, error, refresh, hasFilters, setPage } = list;

  if (error) return <ErrorState message={error.message} onRetry={refresh} />;
  if (!rows) {
    return (
      <div className="space-y-3" role="status" aria-label={`Loading ${label}`}>
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="h-16 rounded-xl" />
        ))}
      </div>
    );
  }
  if (!rows.length) {
    return hasFilters ? (
      <EmptyState
        icon={SearchX}
        title="Nothing matches"
        description="Try another search or clear the filters."
      />
    ) : (
      <EmptyState {...empty} />
    );
  }

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border-border bg-surface md:border">
        <table className="w-full text-left text-sm max-md:block max-md:bg-background">
          <caption className="sr-only">{label}</caption>
          <thead className="border-b border-border bg-surface-secondary text-muted max-md:sr-only">
            <tr>
              {columns.map((column) => (
                <th key={column.label} scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-md:block max-md:space-y-4 md:divide-y md:divide-separator">
            {rows.map((row) => (
              <tr
                key={row._id}
                className="max-md:block max-md:rounded-2xl max-md:border max-md:border-border max-md:bg-surface max-md:p-4"
              >
                {columns.map((column, index) => (
                  <td
                    key={column.label}
                    data-label={column.label}
                    className={`md:px-4 md:py-3 ${
                      index === 0
                        ? "max-md:block max-md:pb-3"
                        : "max-md:flex max-md:items-center max-md:justify-between max-md:gap-4 max-md:border-t max-md:border-separator max-md:py-2.5 max-md:text-right max-md:before:shrink-0 max-md:before:text-muted max-md:before:content-[attr(data-label)]"
                    } ${column.className ?? ""}`}
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PageButtons meta={meta} onChange={setPage} />
    </>
  );
}
