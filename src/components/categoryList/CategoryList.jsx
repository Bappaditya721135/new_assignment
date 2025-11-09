import React from 'react'
import { categories } from '@/constants/categories'

const CategoryList = ({ activeCategory, setActiveCategory, setPage }) => {


  const handleCategoryChange = (category) => {
    setPage(1);
    setActiveCategory(category);
  } 
  return (
    <div className="flex flex-wrap justify-center gap-3 bg-gray-50 dark:bg-gray-800 py-3 shadow-sm">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleCategoryChange(cat)}
          className={`px-4 py-2 text-sm font-medium rounded-full cursor-pointer transform transition-all duration-500 active:scale-95
            ${
              activeCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-blue-600 hover:text-white"
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}

export default CategoryList
