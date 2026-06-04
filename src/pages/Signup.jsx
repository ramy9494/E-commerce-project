import { Container, Grid } from "@mui/material"
import SignupForm from "../features/Authentication/SignupForm"
import LoginLogo from "../ui/LoginLogo"
import SignupLogo from "../ui/SignupLogo"

function Signup() {
    return (
        < Grid container spacing={2}>
            <Grid size={6} sx={{ marginTop: "8vh" }}>
                <SignupLogo></SignupLogo>
            </Grid>
            <Grid size={6} sx={{ marginTop:"8vh" }}>
                <SignupForm></SignupForm>
            </Grid>
        </Grid>
    )
}

export default Signup
