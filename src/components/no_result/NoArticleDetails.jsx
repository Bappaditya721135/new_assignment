"use client";
import React from 'react'
import MainLayout from '@/layouts/MainLayout';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const NoArticleDetails = () => {
    const router = useRouter();
  return (
        <div className="w-full min-h-screen flex flex-col justify-center items-center dark:bg-gray-900 bg-gray-50 transition-colors duration-500 relative">
          <button
            onClick={() => router.back()}
            className="absolute top-6 left-6 flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300 cursor-pointer"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            <span>Back</span>
          </button>

          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 text-center max-w-md">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
              No Article Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              The article you’re looking for is unavailable or wasn’t loaded properly.
            </p>
            <button
              onClick={() => router.push("/")}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-300"
            >
              Go Back Home
            </button>
          </div>
        </div>
  )
}

export default NoArticleDetails
