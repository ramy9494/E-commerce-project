import * as React from "react";
import { createContext, useContext } from "react";
import { useSearchProducts } from "../features/Products/useSearchProducts";

const SearchContext = createContext();

function SearchProvider({children}) {
    const [search, setSearch] = React.useState("");

    function handleSearch(searchInput) {
        setSearch(searchInput);
        console.log(searchInput)
    }
    // useSearchProducts(search);
    // React.useEffect(function () {
    // }, [search])
    return (
        <SearchContext.Provider value={{ search, handleSearch }}>
            {children}
        </SearchContext.Provider>
    )

}

function useSearchContext() {
    const context = useContext(SearchContext);
    if (context === undefined) throw new Error("SearchContext was used outside of DarkMode Provider");
    return context
}

export { SearchProvider, useSearchContext }