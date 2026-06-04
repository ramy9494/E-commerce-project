import Form from "../../ui/Form"
import FormRowVertical from './../../ui/FormRowVertical';
import Input from "../../ui/Input"
import { Button, Container } from "@mui/material";
import { Typography } from '@mui/material';
import * as React from "react";
import { useSignup } from "./useSignup";
import { useForm } from "react-hook-form";

function SignupForm() {
    const { register, handleSubmit, reset, formState, getValues } = useForm();
    const { errors } = formState;
    const { Signup, isSigningup } = useSignup();
    const [userName, setUserName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("")
    const [phone, setPhone] = React.useState(0)

    function addUser(data) {
        // e.preventDefault();
        // Signup({ userName, email, password, phone }
            // { onSettled: res }
        // )
        Signup(data)
        console.log(data)
    }
    function onError(errors) {
        console.log(errors)
    }
    return (
        <Container sx={{ justifyItems: "center" }}>
            <Form style={{ width: "30vw", }} onSubmit={handleSubmit(addUser, onError)}>
                <Typography variant="h3" sx={{ textAlign: "center" }}>Create a new Account</Typography>
                <FormRowVertical
                    label="Username"
                    error={errors?.userName?.message}
                >
                    <Input
                        type="text"
                        id="userName"
                        // value={userName}
                        // onChange={e => setUserName(e.target.value)}
                        disabled={isSigningup}
                        {...register("userName", {
                        required: "This field is required"
                    })}
                    // disabled={isAdding}
                    />
                </FormRowVertical>
                <FormRowVertical
                    label="Email address"
                    error={errors?.Email?.message}>
                    <Input
                        type="text"
                        id="email"
                        // value={email}
                        // onChange={e => setEmail(e.target.value)}
                        disabled={isSigningup}
                        {...register("email", {
                        required: "This field is required"
                    })}
                    // disabled={isAdding}
                    />
                </FormRowVertical>
                <FormRowVertical
                    label="Password"
                    error={errors?.password?.message}>
                    <Input
                        type="password"
                        id="password"
                        // value={password}
                        // onChange={e => setPassword(e.target.value)}
                        disabled={isSigningup}
                        {...register("password", {
                        required: "This field is required"
                    })}
                    // disabled={isAdding}
                    />
                </FormRowVertical>
                <FormRowVertical
                    label="Phone number"
                    error={errors?.Phone?.message}>
                    <Input
                        type="tel"
                        id="phone"
                        // value={phone}
                        // onChange={e => setPhone(e.target.value)}
                        disabled={isSigningup}
                        {...register("phone", {
                        required: "This field is required"
                    })}
                    // disabled={isAdding}
                    />
                </FormRowVertical>
                <FormRowVertical>
                    <Button variant="contained"
                        color="info"
                        type="submit"
                        disabled={isSigningup}
                    >
                        Sign up
                    </Button>
                </FormRowVertical>
            </Form>
        </Container>
    )
}

export default SignupForm
