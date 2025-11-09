"use client";
import React from 'react';
import HeadlineCard from './HeadlineCard';
import LoadingShimmerCard from './LoadingShimmerCard';
import HomeNoResult from '../no_result/HomeNoResult';
import { useTranslation } from '@/context/TranslationContext';

const HeadlinesContainer = ({ topHeadlines, loading, setPage, hasNoMore, loadMoreLoading }) => {
const { translations } = useTranslation();

  const handleLoadMoreClick = () => {
    setPage(prev => prev + 1);
  }
  return (
    <div className="w-full min-h-screen dark:bg-gray-900/80 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-gray-100">{translations["top_headlines"] || "Top Headlines"}</h2>
        {!loading && (!topHeadlines || topHeadlines?.length == 0) && (
            <div className="flex items-center justify-center min-h-[60vh]">
              <HomeNoResult />
            </div>
          )}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading && [...Array(6)].map((_, i) => {
            return <LoadingShimmerCard key={i} />
          })}
          {!loading && topHeadlines?.map((article, i) => {
            return <HeadlineCard key={i} article={article} />
          })}

          {loadMoreLoading && [...Array(6)].map((_, i) => {
            return <LoadingShimmerCard key={i} />
          })}
        </div>
        {!loading && topHeadlines?.length > 0 && !hasNoMore && !loadMoreLoading && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMoreClick}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Loading..." : "Browse more"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeadlinesContainer;
