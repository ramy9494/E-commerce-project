import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout as logoutApi} from "../../services/apiAuth";
import { replace, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useUser } from "./useUser";

export function useLogout() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { user, isLoading, isAuthenticated } = useUser();
    // console.log(user.id)
    const {mutate:logout,isLoading:isLoggingOut }=useMutation({
        mutationFn: logoutApi,
        onSuccess: () => {
            // queryClient.removeQueries("User");
            navigate("/login", { replace: true })
            queryClient.removeQueries(['User', { id: user.id }]);

        },
        onError: err => {
            console.error("Error", err);
            toast.error("Provided Email or Password is incorrect")
        }
    })
    return { logout, isLoggingOut };
}