"use client";

import { useEffect, useState } from "react";
import { FiChevronDown, FiChevronsDown, FiChevronsUp } from "react-icons/fi";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export const ORDER_SELECT = [
  { value: "name", label: "Name" },
  { value: "createdAt", label: "Date created" },
];

interface ISelect {
  placeholder?: string;
  className?: string;
  ariaLabel?: string;
  selected?: string;
}

type Order = "asc" | "desc";

export const TableSort = ({
  className,
  placeholder = "Sort By",
  ariaLabel,
}: ISelect) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const initialSortBy = searchParams.get("sortBy") ?? "";
  const initialOrder = (searchParams.get("order") as Order) ?? "asc";

  const [isOpen, setIsOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string>(initialSortBy);
  const [order, setOrder] = useState<Order>(initialOrder);

  useEffect(() => {
    setSortBy(searchParams.get("sortBy") ?? "");
    setOrder((searchParams.get("order") as Order) ?? "asc");
  }, [searchParams]);

  const selectedOptionLabel =
    ORDER_SELECT.find((option) => option.value === sortBy)?.label ||
    placeholder;

   const setParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (v === undefined) params.delete(k);
      else params.set(k, v);
    }
    const qs = params.toString();
    replace(qs ? `${pathname}?${qs}` : pathname);
  };


  const handleSelect = (value: string) => {
    if (value === sortBy) {
      setSortBy("");
      setParams({ sortBy: undefined, order: undefined, page: "1" });
      setIsOpen(false);
      return;
    }
    setSortBy(value);
    setOrder("asc");
    setParams({ sortBy: value, order: "asc", page: "1" });
    setIsOpen(false);
  };

  const toggleOrder = () => {
    if (!sortBy) return; // nothing to toggle
    const newOrder: Order = order === "asc" ? "desc" : "asc";
    setOrder(newOrder);
    setParams({ order: newOrder });
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Select */}
      <div
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        className={cn(
          "relative rounded-sm py-3 px-4 shadow-input w-full" ,
          "bg-white text-light-text dark:bg-dark-elements dark:text-white"
        )}
      >
        <button
          type="button"
          className="flex w-full min-w-40 items-center justify-between gap-4"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span>{selectedOptionLabel}</span>
          <FiChevronDown />
        </button>

        {isOpen && (
          <div
            role="listbox"
            className={cn(
              "absolute left-0 top-14 z-50 w-full rounded-sm px-4 py-3 shadow-input",
              "bg-white dark:bg-dark-elements"
            )}
          >
            <ul className="flex flex-col gap-3">
              {ORDER_SELECT.map((opt) => {
                const checked = sortBy === opt.value;
                return (
                  <li key={opt.value}>
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="radio"
                        name="table-sort-select"
                        value={opt.value}
                        checked={checked}
                        className="appearance-none"
                        onChange={() => handleSelect(opt.value)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Order toggle (only when a sortBy is chosen) */}
      {sortBy && (
        <button
          type="button"
          onClick={toggleOrder}
          className={cn(
            "flex aspect-square min-w-14 items-center justify-center rounded-md border p-4",
            "border-gray-200 dark:border-dark-borders"
          )}
          aria-label={`Toggle order: ${order}`}
          title={`Order: ${order}`}
        >
          {order === "asc" ? (
            <FiChevronsUp className="stroke-light-text dark:stroke-white" />
          ) : (
            <FiChevronsDown className="stroke-light-text dark:stroke-white" />
          )}
        </button>
      )}
    </div>
  );
};
