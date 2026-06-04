import * as React from 'react';
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import { TextField } from '@mui/material';
import { useCartContext } from '../context/CartContext';

export default function QuantityCounter({item}) {
    const [quantity, setQuantity] = React.useState(1);
    const { totalPrice, setTotalPrice, totalDiscount, setTotalDiscount } = useCartContext();
    console.log(item.price,totalPrice)
    return (
        <ButtonGroup variant="contained" aria-label="Disabled button group">
            <Button onClick={() => (quantity <= 1) ?
                ""
                :
                (setQuantity(quantity - 1),
                    setTotalPrice(totalPrice=>totalPrice-item.price),
                    setTotalDiscount(totalDiscount => totalDiscount - item.discountPercentage)
                    )
            }>➖</Button>
            <TextField type="number" name="" id="" value={quantity} disabled inputProps={{ style: { textAlign: "center", width: "2rem" } }} size="small" />
            <Button onClick={() => {
                setQuantity(quantity + 1);
                setTotalPrice(totalPrice => totalPrice + item.price)
                setTotalDiscount(totalDiscount => totalDiscount + item.discountPercentage)
            }}>➕</Button>
        </ButtonGroup>
    );
}
