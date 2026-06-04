import { Container, Typography } from "@mui/material"
import LoginForm from "../features/Authentication/LoginForm"
import LoginLogo from "../ui/LoginLogo"

function Login() {
    return (
        <Container sx={{ justifyItems: "center", }}>
            <LoginLogo></LoginLogo>
            {/* <Typography variant="h4" color="gold">Login to your account</Typography> */}
            <LoginForm></LoginForm>
        </Container>
    )
}

export default Login
