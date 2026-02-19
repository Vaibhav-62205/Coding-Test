import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const visible = pages.filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1,
  );

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          color: "var(--text-primary)",
        }}
        aria-label="Previous page"
      >
        <ChevronLeft size={15} />
      </button>

      {visible.reduce((acc, page, i, arr) => {
        if (i > 0 && page - arr[i - 1] > 1) {
          acc.push(
            <span
              key={`ellipsis-${page}`}
              className="px-1 font-mono text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              …
            </span>,
          );
        }
        acc.push(
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-sm font-medium transition-all duration-200 hover:scale-105"
            style={{
              background:
                page === currentPage
                  ? "linear-gradient(135deg, var(--gold), #d97706)"
                  : "var(--bg-card)",
              border: page === currentPage ? "none" : "1px solid var(--border)",
              color: page === currentPage ? "#000" : "var(--text-primary)",
              boxShadow:
                page === currentPage ? "0 4px 16px var(--glow)" : "none",
            }}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>,
        );
        return acc;
      }, [])}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105"
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          color: "var(--text-primary)",
        }}
        aria-label="Next page"
      >
        <ChevronRight size={15} />
      </button>
    </div>
  );
}
