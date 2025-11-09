import { SearchProvider } from "@/context/searchContext";
import { TranslationProvider } from "@/context/TranslationContext";
import "@/styles/globals.css";
import { ThemeProvider } from "next-themes";

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true}>
      <TranslationProvider>
        <SearchProvider>
        <Component {...pageProps} />;
      </SearchProvider>
      </TranslationProvider>
    </ThemeProvider>
  )
}
