import { Button, Typography } from "@mui/material"
import FormRow from "../../ui/FormRow"
import Input from "../../ui/Input"
import FileUpload from "../../ui/FileUpload"
import { useForm } from "react-hook-form"
import Form from './../../ui/Form';
import { useAddProduct } from "./useAddProduct.js"
import FileInput from "../../ui/FileInput.jsx"
import { HiCloudArrowUp } from 'react-icons/hi2';

function CreateProductForm() {
    const { register, handleSubmit, reset, formState,getValues } = useForm();

    const { errors } = formState;

    const { isAdding, addProduct } = useAddProduct()

    function addProductt(data) {
        // console.log(data);
        addProduct(data, {
            onSuccess:()=>reset()
        });
    }
    function onError(errors) {
        console.log(errors);
    }

    return (
        <>
            <Typography variant="h4" fontWeight="bold">Add new product</Typography>

            <Form onSubmit={handleSubmit(addProductt, onError)}>
                {/* <label for="name">Cabin name</label> */}
                <FormRow label="Product title" error={errors?.title?.message} >
                    <Input
                        type="text"
                        id="title"
                        {...register("title",{
                            required: "This field is required"
                        })}
                        disabled={isAdding}
                    />
                </FormRow>

                <FormRow label="Category" error={errors?.category?.message}>
                    <Input
                        type="text"
                        id="category"
                        {...register("category", {
                            required:"This field is required"
                        })}
                        disabled={isAdding}
                    />
                </FormRow>

                <FormRow label="Price" error={errors?.price?.message}>
                    <Input
                        type="number"
                        id="price"
                        {...register("price", {
                            required: "This field is required",
                            min: {
                                value: 1,
                                message:"The price should be at least 1 "
                            }
                        })}
                        disabled={isAdding}
                    />
                </FormRow>

                <FormRow label="Discount" error={errors?.discountPercentage?.message}>
                    <Input
                        type="number"
                        id="discountPercentage"
                        defaultValue={0}
                        {...register("discountPercentage", {
                            required: "This field is required",
                            validate: value => value <= +getValues().price || "Discount should be less than the price"
                        })}
                        disabled={isAdding}
                    />
                </FormRow>

                <FormRow label="Description for website" error={errors?.description?.message}>
                    <textarea rows={5}
                        type="text"
                        id="description"
                        defaultValue=""
                        {...register("description", {
                            required: "This field is required"
                        })}
                        disabled={isAdding}
                    />
                </FormRow>

                <FormRow label="Cabin photo">
                    <FileInput
                        id="image"
                        accept="image/*"
                        type="file"
                        
                    />
                    {/* <FileUpload></FileUpload> */}
                </FormRow>

                <FormRow style={{ justifyContent: "end" }}>
                    {/* type is an HTML attribute! */}
                    <Button variant="contained"
                        color="primary"
                        type="submit"
                        disabled={isAdding}
                    >
                        Create new Product
                    </Button>

                    <Button variant="contained"
                        color="error"
                        type="reset"
                    >
                        Cancel
                    </Button>
                </FormRow>
            </Form>
        </>
    )
}

export default CreateProductForm
