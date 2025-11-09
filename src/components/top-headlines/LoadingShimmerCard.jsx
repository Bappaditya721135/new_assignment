import React from 'react'

const LoadingShimmerCard = () => {
    return (
        <div className="bg-white dark:bg-gray-900 shadow-md rounded-lg overflow-hidden animate-pulse h-[340px]">
            <div className="w-full h-56 bg-gray-200 dark:bg-gray-700" />

            <div className="p-4 space-y-3">
                <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6" />
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mt-2" />
            </div>
        </div>
    )
}

export default LoadingShimmerCard
