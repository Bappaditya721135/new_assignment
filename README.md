# News App - Next.js

A news web application built with **Next.js**, featuring top headlines, categories, search. It also supports multiple languages using a custom **TranslationContext**.



---

## Features

- Fetches top headlines from a news API.  
- Filter news by category.  
- Infinite scrolling to load more articles.  
- Multi-language support using `TranslationContext`.  
- Loading shimmer placeholders.  
- No-result page if no articles are found.  

---

## Tech Stack

- **Next.js 13** (App Router / Client Components)  
- **React 18**  
- **Tailwind CSS** for styling  
- **Axios** or `fetch` for API calls  
- **React Context** for search and translations  
- **React Intersection Observer** for infinite scroll  

---

## Setup

1. **Clone the repository:**


2.npm install
# or
yarn install



3.Create a .env.local file in the root directory and add your API key and base URL:

NEXT_PUBLIC_API_BASE_URL=https://newsapi.org/
NEXT_PUBLIC_NEWS_API_KEY=8902ab2c17c84c1f8bc64cd96b7c3271
NEXT_PUBLIC_DEFAULT_COUNTRY=us
NEXT_PUBLIC_API_VERSION=v2


4.now type in the terminal npm run dev or yarn dev.
