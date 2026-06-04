import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../../services/apiAuth";
import toast from "react-hot-toast";

export function useUpdate() {
    const queryClient = useQueryClient();
    const { mutate: update, isLoading:isUpdatingUser } = useMutation({
        mutationFn: updateUser,
        onSuccess: () => {
            queryClient.invalidateQueries(["User"]);
            toast.success("User successfully updated");
        },
        onError: err => {
            toast.error(err.message);
            console.log(err.message)
        }
    })
    return { update, isUpdatingUser };
}