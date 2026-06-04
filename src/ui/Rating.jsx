import * as React from 'react';
import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';
import { Button } from '@mui/material';

export default function HalfRating({productRating}) {
    return (
            <Rating name="half-rating-read" defaultValue={productRating} precision={0.5} readOnly />
    );
}
