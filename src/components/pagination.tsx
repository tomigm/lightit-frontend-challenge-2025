"use client";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
  totalPages: number;
}

export default function Pagination({ totalPages }: PaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;

  const updatePage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.replace(`${pathname}?${params.toString()}`);
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex z-50 items-center gap-2 text-light-text dark:text-white">
      <button
        className="px-3 cursor-pointer py-1 rounded disabled:opacity-40"
        disabled={currentPage === 1}
        onClick={() => updatePage(currentPage - 1)}
      >
        <FiChevronLeft />
      </button>

      <span className="px-2">
        {currentPage} / {totalPages}
      </span>

      <button
        className="px-3 cursor-pointer py-1 rounded disabled:opacity-40"
        disabled={currentPage === totalPages}
        onClick={() => updatePage(currentPage + 1)}
      >
        <FiChevronRight />
      </button>
    </div>
  );
}