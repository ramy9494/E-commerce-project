import { useQuery } from "@tanstack/react-query";
import { getProduct } from "../../services/apiProducts";
import { useParams } from "react-router-dom";

export function useProduct(id) {
    const { productId } = useParams();

    const { isLoading, data: product } = useQuery({
        queryKey: ["Product", +productId],
        queryFn: () => getProduct(+productId)
    })
    // console.log( isLoading,product )
    return { isLoading, product };
}