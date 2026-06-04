import { useMutation } from "@tanstack/react-query";
import { Signup as SignupApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useSignup() {
    const navigate = useNavigate();
    const { mutate: Signup, isLoading: isSigningup } = useMutation({
        mutationFn: SignupApi,
        onSuccess: () => {
            toast.success("New User is Added");
            navigate("/login");
        },
        onError: (err) => {
            console.error("Error", err);
            toast.error("Error in Signing up")
        }
    })
    return { Signup, isSigningup };
}