import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editProduct as editProductApi } from "../../services/apiProducts";
import toast from "react-hot-toast";

export function useEditProduct(data) {
    const queryCllient = useQueryClient();

    const { mutate: editProduct, isLoading: isEditing } = useMutation({
        mutationFn: editProductApi,
        onSuccess: () => {
            queryCllient.invalidateQueries({ queryKey: ["Products"]});
            toast.success("Product is edited successfully");
        },
        onError: err =>  toast.error(err.message)
    })
    return { editProduct, isEditing }
}