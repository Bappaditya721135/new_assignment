"use client";
import CategoryList from "@/components/categoryList/CategoryList";
import HeadlinesContainer from "@/components/top-headlines/HeadlinesContainer";
import MainLayout from "@/layouts/MainLayout";
import { useEffect, useState } from "react";
import { callApi } from "@/utils/callApi";
import { useSearch } from "@/context/searchContext";
import { useRouter } from "next/router";


export default function Home() {
  const { locale } = useRouter();
  const { keyword } = useSearch();
  const [topHeadlines, setTopHeadlines] = useState(null);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasNoMore, setHasNoMore] = useState(false);


  const getTopHeadLines = async () => {
    if(page == 1) {
      setLoading(true);
    } else if(page > 1) {
      setLoadMoreLoading(true);
    }
    const params = {
      page,
      language: locale || "en"
    };
    if (activeCategory) {
      params.category = activeCategory;
    }
    if(keyword) {
      params.q = keyword;
    }
    try {
      const res = await callApi({
        api: '/top-headlines',
        method: 'GET',
        params: params
      })
      if (res && res?.status == "ok") {
        if(page == 1) {
          setTopHeadlines(res?.articles);
        } else {
          if(res?.articles?.length == 0) {
            setHasNoMore(true);
          } else {
            setTopHeadlines(prev => {
            return [...prev, ...res?.articles];
          })
          }
        }
      } else {
        setError({
          success: false,
          message: res?.message || "Failed to fetch top headlines.",
        })
      }
    } catch (error) {
      setError({
        success: false,
        message: error?.message || "Something went wrong while fetching news.",
      });
    } finally {
      setLoading(false);
      setLoadMoreLoading(false);
    }
  }

  useEffect(() => {
    if (typeof window != 'undefined') {
      getTopHeadLines();
      
    }
  }, [keyword, activeCategory, page, locale])
  return (
    <MainLayout>
      <CategoryList activeCategory={activeCategory} setActiveCategory={setActiveCategory} setPage={setPage} />
      <HeadlinesContainer topHeadlines={topHeadlines} loading={loading} setPage={setPage} hasNoMore={hasNoMore} loadMoreLoading={loadMoreLoading} />
    </MainLayout>
  );
}
