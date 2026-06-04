import React from 'react';
import Carousel from 'react-material-ui-carousel';
import { Paper, Box } from '@mui/material';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';

// const images = [
//   "https://cdn.pixabay.com/photo/2023/10/02/14/51/flowers-8289321_640.png",
//   "https://cdn.pixabay.com/photo/2023/09/10/15/15/flowers-8245210_640.png",
//   "https://cdn.pixabay.com/photo/2023/09/04/17/04/saturn-8233220_640.png"
// ];

function ImageCarousel({images}) {
  console.log(images)
  // let i = 0;
  return (
    <Box sx={{ maxWidth: 800, flexGrow: 1, mt: 5 }}>
      <Carousel>
        {images.map((image) => (
          <Card>
            <CardMedia
              component="img"
              alt="green iguana"
              height="100%"
              image={image}
            />
          </Card>
        ))}
      </Carousel>
    </Box>
  );
}

export default ImageCarousel;