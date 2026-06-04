import { useQuery } from "@tanstack/react-query";
import { getProductsByCategory } from "../../services/apiProducts";
import { useParams } from "react-router-dom";

export function useCategory() {
    const { category } = useParams();
    const {isLoading, data } = useQuery({
        queryKey: ["Products", category],
        queryFn: () => getProductsByCategory(category)
    })
    // console.log(data)
    return { isLoading, data };    
}