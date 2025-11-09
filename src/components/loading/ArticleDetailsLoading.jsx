import React from 'react'
import MainLayout from '@/layouts/MainLayout'

const ArticleDetailsLoading = () => {
  return (
        <div className="w-full min-h-screen flex justify-center items-center dark:bg-gray-900 bg-gray-50">
          <div className="animate-pulse w-full max-w-5xl px-4 py-10 grid md:grid-cols-2 gap-8">
            <div className="h-80 bg-gray-300 dark:bg-gray-700 rounded-xl"></div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6"></div>
              <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-1/3"></div>
            </div>
          </div>
        </div>
  )
}

export default ArticleDetailsLoading
