import { createContext, useContext } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";
import toast from "react-hot-toast";
import * as React from "react";

const CartContext = createContext();

function CartProvider({ children }) {
    const [cart, setCart] = useLocalStorageState(localStorage.getItem("cart"), []);

    let netPrice = 0;
    cart?.forEach(item => netPrice += item?.price)
    const [totalPrice, setTotalPrice] = useLocalStorageState("totalPrice", netPrice);

    let netDiscount = 0;
    cart?.forEach(item => netDiscount += item?.discountPercentage)
    const [totalDiscount, setTotalDiscount] = useLocalStorageState("totalDiscount", netDiscount);
    // console.log(totalDiscount)

    function addToCart(item) {
        if (cart?.find(i => i.id === item.id)) {
            toast.error(`${item.title} is already added to the cart`)
        }
        else {
            setCart(cart => [...cart, item]);
            setTotalPrice(totalPrice => totalPrice += item.price);
            setTotalDiscount(totalDiscount => totalDiscount += item.discountPercentage);
            toast.success(`${item.title} is added to the cart`);
        }
    }

    function deleteFromCart(id) {
        setCart(cart?.filter(item => item.id !== id))
        const item = cart?.find(i => i.id === id)
        setTotalPrice(totalPrice => totalPrice -item.price)
        setTotalDiscount(totalDiscount => totalDiscount - item.discountPercentage)
        toast.success(`Item is deleted from the cart`)
        // console.log(cart);
    }

    return (
        <CartContext.Provider value={{ cart, addToCart, deleteFromCart, totalPrice, setTotalPrice, totalDiscount, setTotalDiscount, setCart }}>
            {children}
        </CartContext.Provider>
    )
}

function useCartContext() {
    const context = useContext(CartContext);
    if (context === undefined) throw new Error("Cart Context was used outside of Cart Provider");
    return context;
}

export { CartProvider, useCartContext  }