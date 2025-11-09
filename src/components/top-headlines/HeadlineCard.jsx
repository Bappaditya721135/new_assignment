"use client";
import { useRouter } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react'

const HeadlineCard = ({ article }) => {
  const router = useRouter();
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef();
  const defaultImage = "/assets/images/no_image.jpg";

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      })
    }, { threshold: 0.1 });

    if (imgRef.current) {
      observer.observe(imgRef.current);
    };

    return () => observer.disconnect();
  }, [])

  const handleClick = () => {
    sessionStorage.setItem("article", JSON.stringify(article));
    router.push(`/article/${article.title}`, { state: { article } });
  };
  return (
    <div
      className="bg-white dark:bg-gray-900 shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow transition-color duration-500"
    >
      <div ref={imgRef} className="w-full h-48 bg-gray-200 dark:bg-gray-800">
        {isInView && (
          <img
            src={article.urlToImage || defaultImage}
            alt={article.title}
            className="w-full h-48 object-cover"
            onError={(e) => e.target.src = defaultImage}
          />
        )}
      </div>
      <div className="p-4">
         <h3
          className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
          onClick={handleClick}
        >
          {article.title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-3">
          {article.description || "No description available."}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Source: {article.source?.name || "Unknown"}
        </p>
      </div>
    </div>
  )
}

export default HeadlineCard
