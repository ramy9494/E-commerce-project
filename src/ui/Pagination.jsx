import * as React from 'react';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { useSearchParams } from 'react-router-dom';
import { PAGE_SIZE } from '../utils/constants';

import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router';
import PaginationItem from '@mui/material/PaginationItem';


export default function PaginationLink({ productsCount }) {
    function Content() {
        const location = useLocation();
        const query = new URLSearchParams(location.search);
        const pageCount = Math.ceil(productsCount / PAGE_SIZE);
        const page = parseInt(query.get('page') || '1');
        // console.log(page)
        // console.log(pageCount)
        return (
            <>
                <Typography>Page: {page}</Typography>
                <Pagination
                    page={page}
                    count={pageCount}
                    variant="outlined"
                    color="info"
                    showFirstButton
                    showLastButton
                    renderItem={(item) => (
                        <PaginationItem
                            component={Link}
                            to={`/Products${item.page === 1 ? '' : `?page=${item.page}`}`}
                            {...item}
                        />
                    )}
                />
            </>
        );
    }
    return (
        // <MemoryRouter initialEntries={['/Products']} initialIndex={0}>
        <Routes>
            <Route path="*" element={<Content />} />
        </Routes>
        // </MemoryRouter>
    );
}


// export default function PaginationControlled({productsCount}) {
//     const [page, setPage] = React.useState(1);
//     const [searchParams, setSearchParams] = useSearchParams();
//     // const PAGE_SIZE = 10;
//     const pageCount = Math.ceil(productsCount / PAGE_SIZE);
//     const handleChange = (event, value) => {
//         console.log(value)
//         // searchParams.set("page", value);
//         // setSearchParams(searchParams)
//         setPage(value);
//         console.log(page)
//     };

//     return (
//         <Stack spacing={2}>
//             <Typography>Page: {page}</Typography>
//             <Pagination count={pageCount} page={page} onChange={handleChange} variant="outlined" color="info" showFirstButton showLastButton />
//         </Stack>
//     );
// }
