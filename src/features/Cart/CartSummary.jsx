import { Button, Card, CardContent, Grid, Typography } from '@mui/material';
import { useCartContext } from "../../context/CartContext";

function CartSummary() {
    const { cart, totalPrice, totalDiscount, setCart, setTotalPrice, setTotalDiscount } = useCartContext();
    
    // console.log(totalPrice)

    return (
        <Card>
            <CardContent>
                <Typography variant='h4'><b>Summary</b></Typography>
                
                <Grid container spacing={2} sx={{ justifyContent: "space-evenly", padding: 2.5 }}>

                    <Grid size={{ xs: 6, md: 8 }} sx={{ textAlign: "left" }}>
                        <Typography variant='h5'><b>Total items: </b></Typography>
                    </Grid>
                    <Grid size={{ xs: 6, md: 4 }}>
                        <Typography variant='h5'>{cart?.length}</Typography>
                    </Grid>
                    {/* <hr /> */}
                    <Grid size={{ xs: 6, md: 8 }} sx={{ textAlign: "left" }}>
                        <Typography variant='h5'><b>Total discount:  </b></Typography>
                    </Grid>
                    <Grid size={{ xs: 6, md: 4 }}>
                        <Typography variant='h5' color='error'> -{Math.trunc(totalDiscount * 100) / 100}%</Typography>
                    </Grid>
                    {/* <hr /> */}
                    <Grid size={{ xs: 6, md: 8 }} sx={{ textAlign: "left" }}>
                        <Typography variant='h5'><b>Total price:  </b></Typography>
                    </Grid>
                    <Grid size={{ xs: 6, md: 4 }}>
                        <Typography variant='h5' color='success'>{Math.trunc(totalPrice * 100) / 100}$</Typography>
                    </Grid>

                </Grid>

                <Button variant="contained" color="info" sx={{ margin: "1rem" }}>Proceed</Button>
                <Button variant="outlined" color="error" sx={{ margin: "1rem" }} onClick={() => {
                    setCart(cart => []);
                    setTotalPrice(0);
                    setTotalDiscount(0)
                }}>Clear cart</Button>
            </CardContent>
        </Card>
    )
}

export default CartSummary
