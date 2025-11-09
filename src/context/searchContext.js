"use client";
import { createContext, useContext, useState } from "react";

const searchContext = createContext();

export const SearchProvider = ({ children }) => {
    const [keyword, setKeyword] = useState("");
    return (
        <searchContext.Provider value={{keyword, setKeyword}}>
            {children}
        </searchContext.Provider>
    )
}



export const useSearch = () => useContext(searchContext);