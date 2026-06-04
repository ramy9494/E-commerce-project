import { Grid, Modal, Slide } from "@mui/material";
import { CardActionArea, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { blue, grey, red } from "@mui/material/colors";
import { HiMagnifyingGlass, HiMiniTrash, HiPencilSquare, HiShoppingCart } from "react-icons/hi2";
import { deleteProduct } from "../../services/apiProducts";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useDeleteProduct } from "./useDeleteProduct";
import * as React from "react";
import InputModal from "../../ui/InputModal";
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import Box from '@mui/material/Box';
import EditProductForm from "./EditProductForm";
import { useCartContext } from "../../context/CartContext";

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: "60%",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

function ProductsGrid({ product }) {
    const { id, thumbnail, title, category, price, discountPercentage, availabilityStatus,rating } = product;
    const navigate = useNavigate();
    const { isDeleting, deleteProduct } = useDeleteProduct();
    const [openModal, setOpenModal] = React.useState(false);
    const handleCloseModal = () => setOpenModal(false);
    const { cart, addToCart } = useCartContext();
    const [hover, setHover] = React.useState(false);
    // if (availabilityStatus !== "In Stock") return (
    //     <Grid
    //         size={3}
    //         sx={{ textAlign: "center", borderRadius: '40px', background: 'linear-gradient(180deg, #e4e4e4c0 30%, transparent 90%)' }}
    //         key={id}>
    //         <CardActionArea>
    //             <img src={thumbnail} alt={title} style={{ filter: ' grayscale(100%)' }} />
    //             <h3>{title}</h3>
    //         </CardActionArea>
    //         <br /> <br /><br />
    //         <Typography variant="h3" sx={{ color: red[400], fontWeight: "bold" }}>Out of stock</Typography>
    //     </Grid>
    // )
    return (
        <>
            <Grid
                size={3}
                sx={{ textAlign: "center", borderRadius: '40px', background: 'linear-gradient(180deg, #e4e4e4c0 30%, transparent 90%)', }}
                // key={id}
            >
                <CardActionArea sx={{ position: "relative" }}>
                    {availabilityStatus !== "In Stock" ?
                        <>
                            <img src={thumbnail} alt={title} style={{ filter: ' grayscale(100%)' }} /> 
                            <Typography variant="h3" color="error" sx={{ fontWeight: "bold" }}>Out of stock</Typography>
                        </>
                        :
                        <>
                            <Box
                                onMouseEnter={() => setHover(true)}
                                onMouseLeave={() => setHover(false)}
                                sx={{
                                    position: "absolute", // stays in place
                                    top: 0,
                                    left: 0,
                                    borderRadius: '40px',
                                    height: "100%",
                                    backgroundColor: "rgba(0, 0, 0, 0.5)", // semi-transparent black
                                    alignContent: 'center',
                                    opacity: hover ? 1 : 0,
                                    transition: "opacity 0.4s ease-in-out",
                                }}
                                // onClick={() => navigate(`/products/${id}`)}
                                >
                                <Button variant="contained" color="primary" sx={{ margin: "1rem" }} onClick={() => navigate(`/products/${id}`)} >
                                    <HiMagnifyingGlass size="1.2rem"></HiMagnifyingGlass> Check Product
                                </Button>
                                <Button variant="contained" color="success" onClick={() => addToCart(product)}>
                                    <HiShoppingCart size="1.2rem"></HiShoppingCart>Add to cart
                                </Button>
                                <Button variant="outlined" color="warning" sx={{ margin: "1rem" }} onClick={() => setOpenModal(true)} disabled={isDeleting}>
                                    <HiPencilSquare size="1.2rem"></HiPencilSquare> Edit product
                                </Button>
                                <Button variant="outlined" color="error" sx={{ margin: "1rem" }} onClick={() => deleteProduct(id)} disabled={isDeleting}>
                                    <HiMiniTrash size="1.2rem"></HiMiniTrash> Delete product
                                </Button>
                            </Box>

                            <img src={thumbnail} alt={title} style={{ width:'20vw'}} />
                            <h2 style={{ fontFamily:'serif'}}>{title}</h2>
                            <Typography sx={{ display: "inline-flex" }}>Category: &nbsp;
                                <Typography sx={{ fontWeight: "bold", fontSize: "1.1rem", textTransform: 'capitalize'}}>
                                    {category}
                                </Typography>
                            </Typography> &nbsp;
                            <br />
                            <Typography sx={{ display: "inline-flex" }}>Price: &nbsp;
                                <Typography color="success" sx={{ fontWeight: "bold", fontSize: "1.1rem" }}>
                                    {price}$
                                </Typography>
                            </Typography> &nbsp;
                            <br />
                            <Typography sx={{ display: "inline-flex" }}> Discount: &nbsp;
                                {discountPercentage ?
                                    <Typography color="error" sx={{ fontWeight: "bold", fontSize: "1.1rem" }}>
                                        -{discountPercentage}%
                                    </Typography>
                                    : "--"
                                }
                            </Typography>
                            {/* Discount:<Typography color="error"> {product.discountPercentage}%</Typography> */}
                            <br />
                            <Typography sx={{ display: "inline-flex" }}>Rating: &nbsp;
                                <Typography sx={{ fontWeight: "bold", fontSize: "1.1rem" }}>
                                    {rating}⭐
                                </Typography>
                            </Typography> 
                                <br></br>
                            {/* <div style={{ visibility: showOptions }}>
                                <Button variant="contained" color="primary" sx={{ margin: "1rem" }} onClick={() => navigate(`/products/${id}`)} >
                                    <HiMagnifyingGlass size="1.2rem"></HiMagnifyingGlass> Check Product
                                </Button>
                                <Button variant="contained" color="success" onClick={() => addToCart(product)}>
                                    <HiShoppingCart size="1.2rem"></HiShoppingCart>Add to cart
                                </Button>
                                <Button variant="outlined" color="warning" sx={{ margin: "1rem" }} onClick={() => setOpenModal(true)} disabled={isDeleting}>
                                    <HiPencilSquare size="1.2rem"></HiPencilSquare> Edit product
                                </Button>
                                <Button variant="outlined" color="error" sx={{ margin: "1rem" }} onClick={() => deleteProduct(id)} disabled={isDeleting}>
                                    <HiMiniTrash size="1.2rem"></HiMiniTrash> Delete product
                                </Button>
                            </div> */}
                        </>
                    }
                </CardActionArea>
            </Grid>
            {openModal && <Modal
                aria-labelledby="transition-modal-title"
                aria-describedby="transition-modal-description"
                open={openModal}
                onClose={handleCloseModal}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                slotProps={{
                    backdrop: {
                        timeout: 500,
                    },
                }}
            >
                <Fade in={openModal}>
                    <Box sx={style}>
                        <EditProductForm product={product} onClose={handleCloseModal}></EditProductForm>
                    </Box>
                </Fade>
            </Modal>}
        </>
    )
}

export default ProductsGrid
