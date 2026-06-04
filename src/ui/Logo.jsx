import { Box } from "@mui/material"
import { Link } from "react-router-dom"

function Logo() {
    return (
        <Box sx={{mx:1}}>
            <Link to="/">
                <img src="../../online shop logo.png" alt="Products" style={{ width: "auto", height: "3.5rem" }}></img>
            </Link>
        </Box>
    )
}

export default Logo
