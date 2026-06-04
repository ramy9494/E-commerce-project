import { useForm } from "react-hook-form";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import { useUser } from "./useUser"
import { Button, Typography } from '@mui/material';
import { useState } from "react";
import Input from "../../ui/Input";
import { useUpdate } from "./useUpdate";
import FileUpload from "../../ui/FileUpload";
import FileInput from "../../ui/FileInput";
import toast from "react-hot-toast";

function AccountDetails() {
    const { register, handleSubmit, reset, formState, getValues } = useForm();
    const { errors } = formState;
    const { user: { email, user_metadata: { fullName: currentFullName } } } = useUser();
    // console.log(id, email, role, currentFullName);
    const [fullName, setFullName] = useState(currentFullName)
    const [avatar, setAvatar] = useState(null)
    const [password, setPassword] = useState("")
    const [passwordConfirm, setPasswordConfirm] = useState("")
    const { update, isUpdatingUser } = useUpdate();

    function editUser() {
        password === passwordConfirm ? update({ fullName, avatar, password }) : toast.error("Password doesn't match");
    }

    function onError(errors) {
        console.log(errors)
    }

    return (
        <div style={{ justifyItems: "center" }}>
            <Form onSubmit={handleSubmit(editUser, onError)}>

                <FormRow label="Username:">
                    <Input
                        type="text"
                        id="username"
                        // {...register("username", {
                        //     required: "This field is required"
                        // })}
                        disabled={isUpdatingUser}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                </FormRow>

                <FormRow label="Email:">
                    <Input
                        type="text"
                        id="email"
                        disabled
                        value={email}
                    />
                </FormRow>

                <FormRow
                    label={<p>New Password<br></br>(min 8 characters):</p>}
                    error={errors?.password?.message}
                >
                    <Input
                        type="password"
                        id="password"
                        autoComplete="Currrent Password"
                        disabled={isUpdatingUser}
                        // {...register("password", {
                        //     required: "This field is required",
                        //     minLength: {
                        //         value: 8,
                        //         message:"Password needs min. of 8 characters"
                        //     },
                        // })}
                        onChange={(e) => { setPassword(e.target.value) }}
                    />
                </FormRow>

                <FormRow
                    label="Confirm password"
                    error={errors?.passwordConfirm?.message}
                >
                    <Input
                        type="password"
                        autoComplete="new-password"
                        id="passwordConfirm"
                        disabled={isUpdatingUser}
                        onChange={(e) => setPasswordConfirm(e.target.value)}
                        // {...register("passwordConfirm", {
                        //     required: "This field is required",
                        //     validate: (value) =>
                        //         getValues().password === value || "Passwords need to match",
                        // })}
                    />
                </FormRow>

                <FormRow label="Avatar:">
                    <FileInput
                        type="file"
                        id="avatar"
                        accept="image/*"
                        onChange={(e) => setAvatar(e.target.files[0])}
                        disabled={isUpdatingUser}
                    />
                </FormRow>

                <FormRow style={{ justifyContent: "end" }}>
                    <Button variant="contained"
                        color="info"
                        disabled={(fullName === currentFullName || fullName === "") && avatar === null && (password === "") ? true : false}
                        type="submit">
                        Update Account</Button>
                </FormRow>
            </Form>
        </div>
    )
}

export default AccountDetails
