import { useQuery } from "@tanstack/react-query";
import { searchProduct } from "../../services/apiProducts";

export function useSearchProducts(input) {
    // console.log(input)
    const { isLoading,data } = useQuery({
        queryKey: ["Products",input],
        queryFn: ()=>searchProduct(input)
    })

    return { isLoading,data };
}
