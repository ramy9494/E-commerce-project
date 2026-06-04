import Form from "../../ui/Form"
import FormRowVertical from './../../ui/FormRowVertical';
import Input from "../../ui/Input"
import { Button, Container } from "@mui/material";
import { useLogin } from './useLogin';
import * as React from "react";
import { useNavigate } from "react-router-dom";

function LoginForm() {
    const [email, setEmail] = React.useState("jefivo6127@filipx.com");
    const [password, setPassword] =React.useState("123456")
    const { login, isLogging } = useLogin();
    const navigate = useNavigate();
    function handleSubmit(e) {
        e.preventDefault();
        if (!email || !password) return;
        login({ email, password });
    }

    return (
        <Container sx={{ justifyItems: "center"}}>
            <Form style={{ width: "30vw" }} onSubmit={handleSubmit}>
                <FormRowVertical label="Email address">
                    <Input
                        type="text"
                        id="email"
                        value={email}
                        onChange={e=>setEmail(e.target.value)}
                    // {...register("email", {
                    //     required: "This field is required"
                    // })}
                    // disabled={isAdding}
                    />
                </FormRowVertical>
                <FormRowVertical label="Password">
                    <Input
                        type="password"
                        id="password"
                        value={password}
                        onChange={e=>setPassword(e.target.value)}
                    // {...register("password", {
                    //     required: "This field is required"
                    // })}
                    // disabled={isAdding}
                    />
                </FormRowVertical>
                <Container sx={{justifyContent:"space-between",alignContent:"space-between",alignItems:"space-between",justifyItems:"space-between", display:"block"}}>
                    <Button variant="outlined"
                        color="primary"
                        type="submit"
                    >
                        Login
                    </Button>
                    <Button variant="outlined"
                        color="success"
                        onClick={()=>navigate("/signup")}
                    >
                        Sign up
                    </Button>
                </Container>
            </Form>
        </Container>
    )
}

export default LoginForm
