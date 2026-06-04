import { Grid, CardActionArea, Button, Typography } from "@mui/material";
import { HiBeaker, HiBolt, HiClock, HiComputerDesktop, HiDevicePhoneMobile, HiGiftTop, HiHome, HiInboxStack, HiMagnifyingGlass, HiMiniCake, HiShoppingCart, HiSparkles, HiWrenchScrewdriver } from "react-icons/hi2";
import * as React from "react";
import { useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';
import { useAllProducts } from "../Products/useAllProducts";
import Category from "./Category";

function CategoriesGrid() {
    const { isLoading, products, limit } = useAllProducts();
    // console.log(products)
    const categories = [... new Set(products?.map(product => product.category))]
    // console.log(categories)


    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 1, sm: 2, md: 12 }}>
                    {categories.map(category =>
                        <Category category={category} key={category}></Category>
                    )}
                </Grid>
            </Box>
        </>
    )
}

export default CategoriesGrid
