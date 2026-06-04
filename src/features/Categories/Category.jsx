import { Grid, CardActionArea, Button, Typography } from "@mui/material";
import { HiBeaker, HiBolt, HiClock, HiComputerDesktop, HiDevicePhoneMobile, HiGiftTop, HiHome, HiInboxStack, HiMagnifyingGlass, HiMiniCake, HiShoppingCart, HiSparkles, HiWrenchScrewdriver } from "react-icons/hi2";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';

function Category({category}) {
    const [hover, setHover] = React.useState(false);
    const navigate = useNavigate();

    return (
        <Grid
            size={3}
            sx={{ textAlign: "center", borderRadius: '5rem', background: 'linear-gradient(180deg, #e4e4e475 30%, transparent 90%)' }}
        // key={id}
        >
            <CardActionArea sx={{ position: "relative" }}>
                <Box
                    onMouseEnter={() => setHover(true)}
                    onMouseLeave={() => setHover(false)}
                    sx={{
                        position: "absolute", // stays in place
                        top: 0,
                        left: 0,
                        right: 0,
                        borderRadius: '5rem',
                        height: "100%",
                        backgroundColor: "rgba(0, 0, 0, 0.69)", // semi-transparent black
                        alignContent: 'center',
                        opacity: hover ? 1 : 0,
                        transition: "opacity 0.4s ease-in-out",
                    }}
                    onClick={() => navigate(`/Shopbycategory/${category}`)}
                >
                    {/* <Button variant="contained" color="primary" sx={{ margin: "1rem" }} onClick={() => navigate(`/products/`)} >
                                        <HiMagnifyingGlass size="1.2rem"></HiMagnifyingGlass> Check Product
                                    </Button>
                                    <Button variant="contained" color="success" >
                                        <HiShoppingCart size="1.2rem"></HiShoppingCart>Add to cart
                                    </Button> */}
                    {/* <Button variant="outlined" color="warning" sx={{ margin: "1rem" }} onClick={() => setOpenModal(true)} disabled={isDeleting}>
                                                <HiPencilSquare size="1.2rem"></HiPencilSquare> Edit product
                                            </Button> */}
                    {/* <Button variant="outlined" color="error" sx={{ margin: "1rem" }} onClick={() => deleteProduct(id)} disabled={isDeleting}>
                                                <HiMiniTrash size="1.2rem"></HiMiniTrash> Delete product
                                            </Button> */}
                </Box>
                {category === 'beauty' ? < HiSparkles size={100} /> :
                    category === 'fragrances' ? <HiBeaker size={100} /> :
                        category === 'home-decoration' ? <HiHome size={100} /> :
                            category === 'kitchen-accessories' ? <HiWrenchScrewdriver size={100} /> :
                                category === 'laptops' ? <HiComputerDesktop size={100} /> :
                                    category === 'groceries' ? <HiMiniCake size={100} /> :
                                        category === 'furniture' ? <HiInboxStack size={100} /> :
                                            category === 'mens-shirts' ? <HiBolt size={100} /> :
                                                category === 'mens-watches' ? <HiClock size={100} /> :
                                                    category === 'mobile-accessories' ? <HiDevicePhoneMobile size={100} /> :
                                                        category === 'mens-shoes' ? <HiGiftTop size={100} /> : ''
                }
                <h2 style={{ fontFamily: 'serif', fontWeight: "bold", fontSize: "1.1rem", textTransform: 'capitalize', color: "red" }}>
                    {category}
                </h2>
            </CardActionArea>
        </Grid>
    )
}

export default Category
