"use client";
import { FiSearch } from "react-icons/fi";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { cn } from "@/lib/utils";

const SearchInput = ({
  className,
  ...props
}: React.ComponentProps<"input">) => {
  const searchParams = useSearchParams();
    const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('q', term);
    } else {
      params.delete('q');
    }
    replace(`${pathname}?${params.toString()}`);

  }, 300);

  return (
    <div className={cn(`relative`, className)}>
      <input
        type="text"
        className="shadow-input py-4 pl-12 pr-5 w-full rounded-sm dark:text-white text-light-text bg-white dark:bg-dark-elements placeholder:text-light-input"
        {...props}
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
        placeholder="John Doe..."
        defaultValue={searchParams.get('q')?.toString()}
      ></input>
      <FiSearch className="absolute top-1/2 -translate-y-1/2 left-5 stroke-light-text dark:stroke-white"></FiSearch>
    </div>
  );
};

export default SearchInput;
