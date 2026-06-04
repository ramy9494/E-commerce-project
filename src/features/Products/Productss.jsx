import { Box, Button, CardActionArea, Skeleton, Typography } from "@mui/material"
import { Grid } from "@mui/material";
import { useProducts } from "./useProducts";
import Empty from "../../ui/Empty";
import Skeletonn from "../../ui/Skeletonn";
import { useNavigate, useSearchParams } from "react-router-dom";
import ProductsGrid from "./ProductsGrid";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import { useSearchContext } from "../../context/SearchContext";
import { useSearchProducts } from "./useSearchProducts";
import PaginationLink from './../../ui/Pagination';

function Productss() {

    const { isLoading, products, limit } = useProducts();
    // console.log(isLoading, products, limit)
    const [searchParams] = useSearchParams();
    const productsCount = limit;
    const { search } = useSearchContext();
    const { isLoadingSearch,data} = useSearchProducts(search);
    // console.log(search)
    // console.log(data)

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

    if (!products) return <Empty resourceName="Products"></Empty>

    ///////////////////////            C L I E N T   S I D E     F I L T E R I N G                    ////////////////////
    // let filterval = searchParams.get("availabilityStatus") || "All";
    // let filteredProducts = products;
    // if (filterval === "In Stock") filteredProducts = products.filter(product => product.availabilityStatus === "In Stock")
    // else if (filterval === "Low Stock") filteredProducts = products.filter(product => product.availabilityStatus === "Low Stock")
    // else if (filterval === "All") filteredProducts = products


    ///////////////////////             C L I E N T   S I D E   S O R T I N G                    ////////////////////
    // const sortval = searchParams.get("sortBy") || " ";
    // const [field, direction] = sortval.split("-");
    // const modifier = direction === "asc" ? 1 : -1;
    // let sortedProducts = filteredProducts.sort((a, b) => (a[field] - b[field])*modifier);
    // console.log({sortedProducts})
    // if (isLoadingSearch) return (
    //     <Box sx={{ flexGrow: 1 }}>
    //         <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 1, sm: 2, md: 12 }}>
    //             <Grid size={3}>
    //                 <Skeletonn></Skeletonn>
    //             </Grid>

    //             <Grid size={3}>
    //                 <Skeletonn></Skeletonn>
    //             </Grid>

    //             <Grid size={3}>
    //                 <Skeletonn></Skeletonn>
    //             </Grid>

    //             <Grid size={3}>
    //                 <Skeletonn></Skeletonn>
    //             </Grid>
    //         </Grid>
    //     </Box>
    // )
    
    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 1, sm: 2, md: 12 }}>
                    <Grid size={10}>
                        <Filter filterField={"availabilityStatus"}
                            options={[{ value: "All", label: "All" },
                                { value: "In Stock", label: "In Stock" },
                                { value: "Low Stock", label: "Out of Stock" }]}>
                        </Filter>
                    </Grid>
                    <Grid size={2}>
                        <SortBy options={[
                            // { value: "title-asc", label: "Sort by title (A-Z)" },
                            // { value: "title-dsc", label: "Sort by title (Z-A)" },
                            { value: "price-asc", label: "Sort by price (A-Z)" },
                            { value: "price-dsc", label: "Sort by price (Z-A)" },
                            { value: "discountPercentage-asc", label: "Sort by Discount (A-Z)" },
                            { value: "discountPercentage-dsc", label: "Sort by Discount (Z-A)" },
                        ]}></SortBy>

                    </Grid>
                    {/* <Grid size={6}> */}
                    {/* </Grid> */}


                    {/* {sortedProducts?.map(product => { */}

                    {data ? data.map(product =>
                        <ProductsGrid product={product}></ProductsGrid>
                    ) : products.map(product =>
                        <ProductsGrid product={product} key={product.id}></ProductsGrid>
                    )}

                    {/* {
                        products.map(product =>
                            <ProductsGrid product={product}></ProductsGrid>
                        )
                    } */}
                    
                </Grid>
                {/* <PaginationControlled productsCount={productsCount}></PaginationControlled> */}
                <PaginationLink productsCount={productsCount}></PaginationLink>
            </Box>
        </>
    )
}

export default Productss
