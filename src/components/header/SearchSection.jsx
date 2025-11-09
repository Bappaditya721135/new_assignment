"use client";
import { useSearch } from '@/context/searchContext';
import { useTranslation } from '@/context/TranslationContext';
import React, { useState } from 'react'

const SearchSection = () => {
    const { setKeyword } = useSearch();
    const [search, setSearch] = useState("");
    const { translations } = useTranslation();


    const handleSearch = () => {
        setKeyword(search);
    }

    return (
        <div className="flex items-center space-x-2 w-full max-w-md mx-4">
            <input
                type="text"
                placeholder={translations["search_news"] || "Search news..."}
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:border-gray-700"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" onClick={handleSearch}>
                🔍
            </button>
        </div>
    )
}

export default SearchSection
