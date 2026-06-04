import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { replace, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useUser } from "./useUser";

export function useLogin() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { mutate: login, isLoading: isLogging } = useMutation({
        mutationFn: loginApi,
        onSuccess: (user) => {
            queryClient.setQueryData(["User"], user.id)
            navigate("/", { replace: true })
        },
        onError:(err)=> {
            console.error("Error",err);
            toast.error("Provided Email or Password is incorrect")
        }
    })
    return { login, isLogging }
}