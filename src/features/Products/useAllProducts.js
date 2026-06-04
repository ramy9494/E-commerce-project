import { useQuery } from "@tanstack/react-query";
import { getAllProducts } from "../../services/apiProducts";

export function useAllProducts() {
    const { isLoading, error, data } = useQuery({
        queryKey: ["All products"],
        queryFn:getAllProducts
    })
    const products = data?.products;
    const limit = data?.limit;
    return { isLoading, error, products, limit };
}
