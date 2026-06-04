import { useProduct } from "./useProduct";
import Skeletonn from "../../ui/Skeletonn";
import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Box, Grid } from "@mui/material";
import { green, red } from "@mui/material/colors";
import ImageCarousel from './../../ui/ImageCarousel';
import HalfRating from "../../ui/Rating";
import { HiAtSymbol, HiMiniUser } from "react-icons/hi2";
import { HiShoppingCart } from "react-icons/hi2";
import { useCartContext } from "../../context/CartContext";

function ProductDetails() {
    const { product, isLoading } = useProduct()
    console.log(product)
    const { cart, addToCart } = useCartContext();


    if (isLoading) return (
        <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 1, sm: 2, md: 12 }}>
            <Grid size={3}>
                <Skeletonn></Skeletonn>
            </Grid>

            <Grid size={3}>
                <Skeletonn></Skeletonn>
            </Grid>

            <Grid size={3}>
                <Skeletonn></Skeletonn>
            </Grid>

            <Grid size={3}>
                <Skeletonn></Skeletonn>
            </Grid>
        </Grid>
        </Box>
    )

    if (product.images.length > 1) return (
        <>
            <Grid container spacing={2}>
                <Grid size={4}>
                    <ImageCarousel images={product.images}></ImageCarousel>
                </Grid>

                <Grid size={8}>
                    {/* <Item>size=8</Item> */}
                    <Card>
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                <b>{product?.title}</b>
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.secondary' }}>
                                {product?.description}
                            </Typography>
                            <hr />
                            <br />
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Category</b>: {product?.category}
                            </Typography>
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Brand</b>: {product?.brand}
                            </Typography>
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Price</b>: {product?.price}$
                            </Typography>
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary', display: "inline-flex" }}>
                                <b>Discount Percentage</b>:&nbsp;
                                <Typography variant="p" sx={{ color: red[400] }}> -{product?.discountPercentage}%</Typography>
                            </Typography>
                            {/* <br /> */}
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Shipping</b>: {product?.shippingInformation}
                            </Typography>
                            {/* {product.availabilityStatus == "In Stock" ?
                                <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                    {product?.availabilityStatus}
                                </Typography> :
                                <Typography variant="h6" sx={{ color: red[400] }}>
                                    {product?.availabilityStatus}
                                </Typography>} */}
                            <Typography variant="h5" sx={product.availabilityStatus === "In Stock" ? { color: green[500] } : { color: red[400] }}>
                                {product?.availabilityStatus}
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Dimensions</b>: {product?.dimensions.width}W X {product?.dimensions.height}H X {product?.dimensions.depth}D
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <b>Rating</b>:<HalfRating productRating={product?.rating}></HalfRating>
                                </Box>
                            </Typography>

                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Warranty</b>: {product?.warrantyInformation}
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                {product?.returnPolicy}
                            </Typography>
                            <Typography variant="h6">
                                <b>Top Reviews</b>:
                            </Typography>
                            <Typography variant="p">
                                {product?.reviews.map((review) =><>
                                    <Box component="section" sx={{ p: 2, display: 'inline-block', m: 1 }} >
                                        <p><HiMiniUser />{" "+review.reviewerName}</p>
                                        <p><HiAtSymbol />{" " +review.reviewerEmail}</p>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <HalfRating productRating={review.rating}></HalfRating> <b>{review.comment}</b>
                                        </Box>
                                        <h4>{review.date.split("",10)}</h4>
                                    </Box>
                                </>
                                )}
                            </Typography>
                            <hr />

                        </CardContent>
                        <CardActions>
                            <Button size="small">Share</Button>
                            <Button size="small">Learn More</Button>
                        </CardActions>
                    </Card>
                </Grid>
            </Grid>
        </>
    )

    return (
        <>
            <Grid container spacing={2}>
                <Grid size={4}>
                    {/* <Item>size=4</Item> */}
                    <Card>
                        <CardMedia
                            component="img"
                            alt="green iguana"
                            // height="100%"
                            image={product?.images[0]}
                        />
                    </Card>
                </Grid>

                <Grid size={8}>
                    {/* <Item>size=8</Item> */}
                    <Card>

                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                <b>{product?.title}</b>
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.secondary' }}>
                                {product?.description}
                            </Typography>
                            <hr />
                            <br />
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Category</b>: {product?.category}
                            </Typography>
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Brand</b>: {product?.brand ? product?.brand : <del>None</del>}
                            </Typography>
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Price</b>: {product?.price}$
                            </Typography>
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary', display: "inline-flex" }}>
                                <b>Discount Percentage</b>:&nbsp;
                                <Typography variant="p" sx={{ color: red[400] }}> -{product?.discountPercentage}%</Typography>
                            </Typography>
                            {/* <br /> */}
                            {/* <br /> */}
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Shipping</b>: {product?.shippingInformation}
                            </Typography>
                            {/* {product.availabilityStatus == "In Stock" ?
                                <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                    {product?.availabilityStatus}
                                </Typography> :
                                <Typography variant="h6" sx={{ color: red[400] }}>
                                    {product?.availabilityStatus}
                                </Typography>} */}
                            <Typography variant="h5" sx={product.availabilityStatus ==+ "In Stock" ? { color: green[500] } : { color: red[400] }}>
                                {product?.stock} {product?.availabilityStatus}
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Dimensions</b>: {product?.dimensions.width}W X {product?.dimensions.height}H X {product?.dimensions.depth}D
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <b>Rating</b>: <HalfRating productRating={product?.rating}></HalfRating>
                                </Box>
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                <b>Warranty</b>:{product?.warrantyInformation}
                            </Typography>
                            <Typography variant="h6" sx={{ color: 'text.primary' }}>
                                {product?.returnPolicy}
                            </Typography>
                            <Typography variant="h6">
                                <b>Top Reviews</b>:
                            </Typography>
                            <Typography variant="p">
                                {product?.reviews.map((review) => <>
                                    <Box component="section" sx={{ p: 2, display: 'inline-block' }} >
                                        <p><HiMiniUser />{" " + review.reviewerName}</p>
                                        <p><HiAtSymbol />{" " + review.reviewerEmail}</p>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <HalfRating productRating={review.rating}></HalfRating> <b>{review.comment}</b>
                                        </Box>
                                        <h4>{review.date.split("", 10)}</h4>
                                    </Box>
                                </>
                                )}
                            </Typography>
                            <hr />

                        </CardContent>
                        <CardActions sx={{justifyContent:"end"}}>
                            <Button variant="contained" color="success" onClick={() => addToCart(product)}>
                                <HiShoppingCart size="1.2rem"></HiShoppingCart>Add to cart
                            </Button>
                            <Button size="small">Share</Button>
                            <Button size="small">Learn More</Button>
                        </CardActions>
                    </Card>
                </Grid>
            </Grid>


        </>
    )
}

export default ProductDetails
