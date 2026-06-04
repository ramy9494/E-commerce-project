import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import HalfRating from '../../ui/Rating';
import QuantityCounter from '../../ui/QuantityCounter';
import { HiMiniTrash } from 'react-icons/hi2';
import { HiEye } from 'react-icons/hi2';
import { Button, Card, CardContent, IconButton, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../../context/CartContext';
import Empty from './../../ui/Empty';

function CartItem() {
    const navigate = useNavigate();
    const { cart, deleteFromCart } = useCartContext();

    // function updateTotalPrice(newTotalPrice) {
    //     setTotalPrice(newTotalPrice);
    // }

    // function updateTotalDiscount(totalD) {
    //     setTotalDiscount(totalD);
    // }

    function handleDelete(id) {
        deleteFromCart(id)
    }

    if (!cart.length) return <Empty resourceName="Cart items"></Empty>

    return (
        <div style={{ textAlign: "left", margin: 14 }}>
            {
                cart?.map((item) =>
                    <List sx={{ width: '100%', justifyContent: "center" }} key={item.id}>
                        <ListItem alignItems="flex-start" >
                            <ListItemAvatar sx={{ marginTop: '2rem' }}>
                                <img src={item.thumbnail} alt={item.title} style={{ width: '9vw', marginRight: '1rem' }} />
                            </ListItemAvatar>
                            <ListItemText
                                primary={<h3><b><u>{item.title}</u></b></h3>}
                                secondary={
                                    <>
                                        <Typography>{item.description}</Typography>
                                        <br />
                                        <Typography
                                            // component="span"
                                            variant="h6"
                                            sx={{ display: 'inline', mr: 5 }}
                                            color='success'
                                        >
                                            {item.price}$
                                        </Typography>

                                        {item.discountPercentage ? <Typography
                                            component="span"
                                            variant="h6"
                                            sx={{ display: 'inline', mr: 5 }}
                                            color='error'
                                        >
                                            -{item.discountPercentage}%
                                        </Typography> : "--"}

                                        <Typography
                                            // component="span"
                                            variant="h6"
                                            sx={{ display: 'inline', mr: 5 }}
                                        >
                                            {item.stock} in stock
                                        </Typography>

                                        <HalfRating productRating={item?.rating}></HalfRating>
                                        <br />
                                        <div style={{ textAlign: "end" }}>
                                            <QuantityCounter item={item}></QuantityCounter>&nbsp;
                                            |<IconButton color='error' onClick={() => handleDelete(item.id)}><HiMiniTrash></HiMiniTrash></IconButton>
                                            |<IconButton color='primary' onClick={() => navigate(`/products/${item.id}`)}><HiEye></HiEye></IconButton>
                                        </div>
                                    </>
                                }
                            />
                        </ListItem>
                        <hr />
                    </List>
                )
            }
        </div>
    )
}

export default CartItem
