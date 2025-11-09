"use client";
import React from "react";
import { useTranslation } from "@/context/TranslationContext";
import { Search } from "lucide-react";

const HomeNoResult = () => {
    const { translations } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[50vh] px-4">
      <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-full mb-4">
        <Search className="w-10 h-10 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
        {translations["no_results"] || "No Result Found"}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-md">
        {translations["try_searching"] || "Try searching with different keywords or filters."}
      </p>
    </div>
  );
};

export default HomeNoResult;
