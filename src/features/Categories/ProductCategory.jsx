import { Box, Grid } from "@mui/material";
import { useCategory } from "./useCategory"
import Skeletonn from "../../ui/Skeletonn";
import { useParams } from "react-router-dom";
import ProductsGrid from "../Products/ProductsGrid";
import ProductCategoryPagination from "../../ui/ProductCategoryPagination";

function ProductCategory() {
    const { isLoading, data } = useCategory();
    // const category = useParams();
    // console.log(category)
    // console.log(...data)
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

    if (!isLoading) return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 1, sm: 2, md: 12 }}>
                    
                    { data.map(product =>
                        <ProductsGrid product={product}></ProductsGrid>
                    )}

                </Grid>
                <ProductCategoryPagination productsCount={data.length}></ProductCategoryPagination>
            </Box>
        </>
    )
}

export default ProductCategory
