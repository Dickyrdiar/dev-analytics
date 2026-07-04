"use client";

import type { DataTableProps } from "@/types";

export default function DataTable({ columns, rows, onRowClick, pagination }: DataTableProps) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-neutral-800">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left font-mono text-[11px] font-medium uppercase tracking-widest text-text-label"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                onClick={() => onRowClick?.(row)}
                className={`border-b border-neutral-800 last:border-0 transition-colors ${
                  onRowClick ? "cursor-pointer hover:bg-neutral-800/50" : ""
                }`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3 text-sm text-text-body">
                    {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pagination && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-800">
          <span className="text-xs text-text-label">
            Showing 1-{rows.length} of {pagination.total}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={pagination.onPrev}
              className="rounded-[8px] border border-neutral-700 px-3 py-1.5 text-xs text-neutral-400 hover:bg-neutral-800"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={pagination.onNext}
              className="rounded-[8px] border border-neutral-700 px-3 py-1.5 text-xs text-neutral-400 hover:bg-neutral-800"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
