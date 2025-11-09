"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import ArticleDetailsLoading from "@/components/loading/ArticleDetailsLoading";
import NoArticleDetails from "@/components/no_result/NoArticleDetails";
import { useTranslation } from "@/context/TranslationContext";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const ArticleDetails = () => {
  const { translations } = useTranslation();
  const router = useRouter();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const defaultImage = "/assets/images/no_image.jpg";

  useEffect(() => {
    const timer = setTimeout(() => {
      const stored = sessionStorage.getItem("article");
      if (stored) {
        setArticle(JSON.parse(stored));
      }
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);



  return (
    <MainLayout>
      {loading && <ArticleDetailsLoading />}
      {!loading && !article && <NoArticleDetails />}
      {!loading && article && (
        <div className="relative w-full min-h-screen dark:bg-gray-900 bg-gray-50 transition-colors duration-500 pt-7">
          <button
            onClick={() => router.push("/")}
            className="cursor-pointer absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-100 rounded-md shadow-md transition-all duration-300 z-50"
          >
            <ArrowLeft size={18} />
            <span>{translations["back"] || "Go Back"}</span>
          </button>

          <div className="max-w-6xl mx-auto px-4 py-12">
          </div>

          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="grid md:grid-cols-2 gap-10 items-start">
              <div className="w-full aspect-square">
                <img
                  src={article.urlToImage || defaultImage}
                  alt={article.title}
                  className="w-full h-full object-contain rounded-xl shadow-md bg-white dark:bg-gray-800 p-2"
                  onError={(e) => (e.target.src = defaultImage)}
                />
              </div>

              <div className="flex flex-col justify-center">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-snug">
                  {article.title}
                </h1>

                <div className="flex flex-wrap items-center text-gray-600 dark:text-gray-400 text-sm mb-6">
                  <span className="mr-3 font-medium">
                    {article.author || "Unknown Author"}
                  </span>
                  <span>•</span>
                  <span className="ml-3">
                    {article.publishedAt
                      ? new Date(article.publishedAt).toDateString()
                      : "Unknown Date"}
                  </span>
                </div>

                <p className="text-lg text-gray-800 dark:text-gray-200 mb-4 leading-relaxed">
                  {article.description}
                </p>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                  {article.content ||
                    "Full article content is not available for this source."}
                </p>

                <Link
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-300 w-fit cursor-pointer"
                >
                  {translations["browse_more_article"] || "Browse more Article"}
                </Link>

              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
};

export default ArticleDetails;
