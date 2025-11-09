"use client";

import React, { useEffect, useState } from 'react'
import { useTheme } from 'next-themes';

const ThemeToggle = () => {
    const { theme, setTheme, systemTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if(!mounted) return null;

    const currentTheme = theme === "system" ? systemTheme : theme;
  return (
     <button
      onClick={() =>
        setTheme(currentTheme === "dark" ? "light" : "dark")
      }
      className="px-3 py-2 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 text-sm rounded-md"
    >
      {currentTheme === "dark" ? "🌞 Light Mode" : "🌙 Dark Mode"}
    </button>
  )
}

export default ThemeToggle
