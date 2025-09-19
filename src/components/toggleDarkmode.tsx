"use client";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { FaSpinner } from "react-icons/fa6";

export default function ModeToggle() {
  const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false)

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };
useEffect(() =>  setMounted(true), [])

  if (!mounted) return (
    <FaSpinner className="animate-spin fill-white mix-blend-exclusion"></FaSpinner>
  )


  return (
    <button
      className="gap-2 border-gray-200 dark:border-dark-borders border-1 p-4 rounded-md cursor-pointer flex justify-between items-center"
      onClick={toggleTheme}
    >
      {theme === "light" ? (
        <>
          <FiMoon className="stroke-black" />
        </>
      ) : (
        <>
          <FiSun />
        </>
      )}
    </button>
  );
}
