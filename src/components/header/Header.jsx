import React from "react";
import SearchSection from "./SearchSection";
import ThemeToggle from "./ThemeToggle";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const showSearch = pathname === "/";
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 shadow-sm border-b border-gray-200 dark:border-gray-800 transition-colors duration-500">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-6 py-3">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-lg bg-blue-600 dark:bg-blue-500 text-white"></div>
          <Link href="/">
            <span className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
              News<span className="text-blue-600 dark:text-blue-400">App</span>
            </span>
          </Link>
        </div>
      {
        showSearch && (
          <div className="flex-1 max-w-md mx-4 hidden md:block">
          <SearchSection />
        </div>
        )
      }

        <div className="flex items-center space-x-3">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <SearchSection />
      </div>
    </header>
  );
};

export default Header;
