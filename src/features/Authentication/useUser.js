import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../services/apiAuth";
import { useCartContext } from "../../context/CartContext";

export function useUser() {
    const { cart, addToCart, deleteFromCart } = useCartContext();

    const {data:user, isLoading } = useQuery({
        queryKey: ["User"],
        queryFn: getCurrentUser
    })
    return { user, isLoading, isAuthenticated: user?.role === "authenticated" };
}