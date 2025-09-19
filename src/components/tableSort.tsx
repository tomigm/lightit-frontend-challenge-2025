'use client'

import { useState } from "react";
import { FiChevronDown, FiChevronsDown, FiChevronsUp } from "react-icons/fi";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };
export const ORDER_SELECT = [
    {value:"name", label: "Name"},
    {value:"createdAt", label: "Date created"}
]


interface ISelect {
  placeholder?: string;
  className?: string;
  ariaLabel?: string
}


export const OrderToggle = () => {
   const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [order, setOrder] = useState<string>(searchParams.get('order')?.toString() ?? 'asc');

  const toggleTheme = () => {
    setOrder(order === "asc" ? "desc" : "asc");
    const params = new URLSearchParams(searchParams);
    if (order) {
      params.set('order', order);
    } else {
      params.delete('region');
    }
    replace(`${pathname}?${params.toString()}`);
  };


  return (
    <button
      className="aspect-square min-w-14 border-gray-200 dark:border-dark-borders border-1 p-4 rounded-md cursor-pointer flex justify-center items-center"
      onClick={toggleTheme}
    >
      {order === "asc" ? (
        <>
        <FiChevronsUp className="  stroke-light-text dark:stroke-white"/>
        </>
      ) : (
        <>
          <FiChevronsDown className="stroke-light-text dark:stroke-white"/>
        </>
      )}
    </button>
  );
}


export const SelectSort: React.FC<ISelect> = ({
  className,
  placeholder = "Sort By",
  ariaLabel
}) => { 
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const [selectedValue, setSelectedValue] = useState<string>(searchParams.get('sortBy')?.toString() ?? "");
  const [isOpen, setIsOpen] = useState<boolean>(false);
 

const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('sortBy', term);
    } else {
      params.delete('sortBy');
      params.delete('order');
    }
    replace(`${pathname}?${params.toString()}`);

  };
  
  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSelectedValue(newValue);
    handleSearch(newValue);
    setIsOpen(false);
    
  };
 const handleRadioClick = (e: React.MouseEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    if (value === selectedValue) {
      e.preventDefault(); // keeps UI from briefly re-checking
      setSelectedValue("");
      handleSearch('');
      setIsOpen(false);
    }
  };
  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const selectedOptionLabel =
    ORDER_SELECT.find((option) => option.value === selectedValue)?.label ||
    placeholder;

  return (
    <div aria-label={ariaLabel} aria-haspopup="listbox" className={cn("bg-white text-light-text dark:text-white dark:bg-dark-elements relative shadow-input py-4 px-5 rounded-sm  ", className)}>
      <div className="flex items-center justify-between gap-4 cursor-pointer" onClick={toggleDropdown}>
        {selectedOptionLabel}
        <FiChevronDown  />
      </div>

      {isOpen && (
        <div className="z-50 bg-white dark:bg-dark-elements rounded-sm shadow-input  absolute top-16 left-0 w-full px-5 py-4 flex flex-col gap-4">
          {ORDER_SELECT.map((option) => (
            <label key={option.value} className=" cursor-pointer">
              <input
                type="radio"
                name="custom-select-radio"
                value={option.value}
                checked={selectedValue === option.value}
                onChange={handleRadioChange}
                onClick={handleRadioClick}
                className="appearance-none"
              />
              {option.label}
            </label>
          ))}
        </div>
      )}


    </div>
  );
};


export const TableSort = () => {
   const searchParams = useSearchParams();


  return (
    <div className="flex gap-4">      
            
            <SelectSort/>
            {searchParams.get('sortBy') ?
            <OrderToggle/> 
            : <></>
            }            
    </div>
  );
}
