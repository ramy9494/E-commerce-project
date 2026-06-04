import * as React from 'react';
import Grid from '@mui/material/Grid';
import { Button, Card, CardContent, IconButton, Typography } from '@mui/material';
import { useCartContext } from "../../context/CartContext";
import CartItem from './CartItem';
import CartSummary from './CartSummary';

function Cart() {
    // let cartItems = localStorage.getItem("cart");
    const { cart, addToCart, deleteFromCart } = useCartContext();

    // let totalPricee = 0;
    // cart?.forEach(item => totalPricee += item.price)
    // const [totalPrice, setTotalPrice] = React.useState(totalPricee);
    // // console.log(totalPrice)

    // function updateTotalPrice(total) {
    //     setTotalPrice(total);
    // }

    // let totalDiscountt = 0;
    // cart?.forEach(item => totalDiscountt += item.discountPercentage)
    // const [totalDiscount, setTotalDiscount] = React.useState(totalDiscountt);
    // // console.log(totalDiscount)

    // function updateTotalDiscount(totalD) {
    //     setTotalDiscount(totalD);
    // }

    return (
        <Grid container spacing={2} sx={{ justifyContent: "space-evenly", padding: 2.5 }}>
            <Grid size={{ xs: 12, md: 7 }} sx={{ padding: '1rem', borderRadius: 3, textAlign: "center" }}>
                <Card>
                    <CardContent>
                        <Typography variant='h4'><b>Cart Items({cart?.length})</b></Typography>
                        {/* <CartItem totalPrice={totalPrice} setTotalPrice={updateTotalPrice} discount={totalDiscount} setTotalDiscount={updateTotalDiscount}> */}
                            <CartItem>
                        </CartItem>
                    </CardContent>
                </Card>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }} sx={{ padding: '1rem', borderRadius: 3, textAlign: "center" }}>
                {/* <CartSummary totalPrice={totalPrice} totalDiscount={totalDiscount}></CartSummary> */}
                <CartSummary></CartSummary>
            </Grid>
        </Grid>
    );
}

export default Cart
