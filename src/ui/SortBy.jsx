import { FormControl, InputLabel, Select } from "@mui/material"
import { useSearchParams } from "react-router-dom"
import MenuItem from '@mui/material/MenuItem';

function SortBy({ options }) {
    const [searchParams, setSearchParams] = useSearchParams();
    const sortBy = searchParams.get("sortBy") || "";
    function handleChange(e) {
        searchParams.set("sortBy", e.target.value)
        setSearchParams(searchParams)
    }
    return (
        <FormControl sx={{ m: 1, minWidth: 100 }}>
            <InputLabel id="demo-simple-select-autowidth-label">Sort by</InputLabel>
            <Select
                labelId="demo-simple-select-autowidth-label"
                id="demo-simple-select-autowidth"
                value={sortBy}
                onChange={handleChange}
                autoWidth
                label="Sort by"
            >
                {options.map(option => <MenuItem value={option.value}>
                    {option.label}
                </MenuItem>)}
            </Select>
        </FormControl>
    )
}

export default SortBy
