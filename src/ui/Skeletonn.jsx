import * as React from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { Grid } from '@mui/material';
import { Container } from '@mui/material';

function Skeletonn() {
    return (
        <Container>
            <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 1, sm: 2, md: 12 }}>
                <Stack spacing={1}>
                    {/* For other variants, adjust the size with `width` and `height` */}
                    {/* <Skeleton variant="circular" width={400} height={400} /> */}
                    <Skeleton variant="rectangular" width={300} height={400} />
                    <Skeleton variant="text" width={300} />
                    <Skeleton variant="text" width={300} />
                    <Skeleton variant="text" width={300} />
                    {/* <Skeleton variant="rectangular" width={210} height={60} /> */}
                </Stack>

                <Stack spacing={1}>
                    {/* For other variants, adjust the size with `width` and `height` */}
                    {/* <Skeleton variant="circular" width={400} height={400} /> */}
                    <Skeleton variant="rectangular" width={300} height={400} />
                    <Skeleton variant="text" width={300} />
                    <Skeleton variant="text" width={300} />
                    <Skeleton variant="text" width={300} />
                    {/* <Skeleton variant="rectangular" width={210} height={60} /> */}
                </Stack>

                <Stack spacing={1}>
                    {/* For other variants, adjust the size with `width` and `height` */}
                    {/* <Skeleton variant="circular" width={400} height={400} /> */}
                    <Skeleton variant="rectangular" width={300} height={400} />
                    <Skeleton variant="text" width={300} />
                    <Skeleton variant="text" width={300} />
                    <Skeleton variant="text" width={300} />
                    {/* <Skeleton variant="rectangular" width={210} height={60} /> */}
                </Stack>

            </Grid>
        </Container>
    )
}

export default Skeletonn
