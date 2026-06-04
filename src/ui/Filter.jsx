import { useSearchParams } from "react-router-dom"
import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

function Filter({ filterField, options }) {
    const [searchParams, setSearchParams] = useSearchParams();
    // console.log(options[0].value)
    function handleClick(value) {
        if(searchParams.get("page")) searchParams.set("page", 1);
        searchParams.set(filterField,value);
        setSearchParams(searchParams);
    }

    return (
        <ButtonGroup variant="outlined" aria-label="Basic button group">
            {options?.map(option =>
                <Button key={option.value}
                    onClick={() => handleClick(option.value)}
                    sx={{
                        bgcolor: searchParams.get(filterField) === option.value ? "info.main" : "",
                        color: searchParams.get(filterField) === option.value ? "white" : "" }}>
                    {option.label}
                </Button>
            )}
        </ButtonGroup>
    )
}
export default Filter
