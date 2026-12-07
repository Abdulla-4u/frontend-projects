import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function getPageNumbers(currentPage: number, totalPages: number) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "...", totalPages] as const;
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "...",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ] as const;
  }

  return [
    1,
    "...",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "...",
    totalPages,
  ] as const;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  const buttonClass = "flex size-9 items-center justify-center rounded-lg text-sm transition-colors duration-200";

  return (
    <nav
      aria-label="Movie results pagination"
      className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/[0.07] pt-7 sm:flex-row"
    >
      <p className="text-xs text-zinc-500">
        Page <span className="font-semibold text-zinc-300">{currentPage}</span>{" "}
        of <span className="font-semibold text-zinc-300">{totalPages}</span>
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Go to previous page"
          className={`${buttonClass} border border-white/8 text-zinc-400 hover:border-white/20 hover:bg-white/6 hover:text-white disabled:pointer-events-none disabled:opacity-30`}
        >
          <ChevronLeft size={17} />
        </button>

        {pages.map((page, index) => {
          if (page === "...") {
            return (
              <span
                key={`ellipsis-${index}`}
                aria-hidden="true"
                className="flex size-9 items-center justify-center text-sm text-zinc-600"
              >
                ...
              </span>
            );
          }

          const isActive = page === currentPage;

          return (
            <motion.button
              key={page}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => onPageChange(page)}
              aria-label={`Go to page ${page}`}
              aria-current={isActive ? "page" : undefined}
              className={`${buttonClass} ${
                isActive
                  ? "bg-brand font-semibold text-white shadow-md shadow-brand/20"
                  : "text-zinc-400 hover:bg-white/[0.07] hover:text-white"
              }`}
            >
              {page}
            </motion.button>
          );
        })}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Go to next page"
          className={`${buttonClass} border border-white/8 text-zinc-400 hover:border-white/20 hover:bg-white/6 hover:text-white disabled:pointer-events-none disabled:opacity-30`}
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </nav>
  );
}
