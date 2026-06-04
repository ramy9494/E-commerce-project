import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getProducts } from "../../services/apiProducts";
import { useSearchParams } from "react-router-dom";
import * as React from "react";
import { PAGE_SIZE } from "../../utils/constants";
import { useCartContext } from "../../context/CartContext";

export function useProducts() {
    const [searchParams] = useSearchParams();
    const filterValue = searchParams.get("availabilityStatus")
    const filter = !filterValue || filterValue === "All" ? null : { field: "availabilityStatus", value: filterValue }
    // console.log(filter);
    const sortval = searchParams.get("sortBy") || " ";
    const [field, direction] = sortval.split("-");
    const modifier = direction === "asc" ? 1 : -1;
    const sortBy = { field, modifier };

    const page = searchParams.get("page") || 1

    const { isLoading, error, data } = useQuery({
        queryKey: ["Products", filter, sortBy, page],
        queryFn: () => getProducts({ filter, sortBy, page })
    });


    // console.log(isLoading, error, data?.products )
    // console.log( data )
    const products = data?.products
    const limit = data?.limit
    
    const queryClient = useQueryClient();
    const pageCount = Math.ceil(limit / PAGE_SIZE);
    if (page < pageCount)
        queryClient.prefetchQuery({
            queryKey: ["Products", filter, sortBy, +page + 1],
            queryFn: () => getProducts({ filter, sortBy, page: +page + 1 })
        })

    if (page > 1)
        queryClient.prefetchQuery({
            queryKey: ["Products", filter, sortBy, +page - 1],
            queryFn: () => getProducts({ filter, sortBy, page: +page - 1 })
        })  

    return { isLoading, error, products, limit };
}