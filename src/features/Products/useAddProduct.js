import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addProductApi } from "../../services/apiProducts";
import toast from "react-hot-toast";

export function useAddProduct() {
    const queryClient = useQueryClient();
    const { isLoading: isAdding, mutate: addProduct } = useMutation({
        mutationFn: addProductApi,
        onSuccess: () => {
            toast.success("New product added Successfully");
            queryClient.invalidateQueries({
                queryKey: ["products"]
            });
        },
        onError: err => toast.error(err.message)

    })
    return { isAdding, addProduct };
}