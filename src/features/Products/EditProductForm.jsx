import Button from '@mui/material/Button';
import { useForm } from 'react-hook-form';
import FormRow from '../../ui/FormRow';
import FileUpload from '../../ui/FileUpload';
import Form from '../../ui/Form';
import InputModal from '../../ui/InputModal';
import { useEditProduct } from './useEditProduct';

function EditProductForm({ product, onClose }) {
    const { register, formState, getValues, handleSubmit } = useForm();
    const { errors } = formState;
    const { id, thumbnail, title, category, price, discountPercentage, description } = product;
    const { editProduct, isEditing } = useEditProduct();

    function editProductt(data) {
        data.id = id;
        editProduct(data, {
            onSuccess:()=>onClose()
        });
        // console.log(editProduct, isEditing)

    }
    function onError(errors) {
        console.log(errors)
    }

    return (
        <Form onSubmit={handleSubmit(editProductt,onError)}>
            <FormRow label="Product title" error={errors?.title?.message} disabled={isEditing}>
                <InputModal
                    type="text"
                    id="title"
                    {...register("title", {
                        required: "This field is required"
                    })}
                    disabled={isEditing}
                    defaultValue={title}    
                />
            </FormRow>

            <FormRow label="Category" error={errors?.category?.message}>
                <InputModal
                    type="text"
                    id="category"
                    {...register("category", {
                        required: "This field is required"
                    })}
                    disabled={isEditing}
                    defaultValue={category}
                />
            </FormRow>

            <FormRow label="Price" error={errors?.price?.message}>
                <InputModal
                    type="number"
                    id="price"
                    {...register("price", {
                        required: "This field is required",
                        min: {
                            value: 1,
                            message: "The price should be at least 1 "
                        }
                    })}
                    disabled={isEditing}
                    defaultValue={price}
                />
            </FormRow>

            <FormRow label="Discount" error={errors?.discountPercentage?.message}>
                <InputModal
                    type="number"
                    id="discountPercentage"
                    // defaultValue={0}
                    {...register("discountPercentage", {
                        required: "This field is required",
                        // validate: value => value <= +getValues().price || "Discount should be less than the price"
                    })}
                    disabled={isEditing}
                    defaultValue={discountPercentage}
                />
            </FormRow>

            <FormRow label="Description for website" error={errors?.description?.message}>
                <textarea
                    // style={{width:"fit-content"}}
                    rows={5}
                    type="text"
                    id="description"
                    {...register("description", {
                        required: "This field is required"
                    })}
                    disabled={isEditing}
                    defaultValue={description}
                    style={{ width: "20rem" }}
                />
            </FormRow>

            <FormRow label="Cabin photo">
                {/* <FileInput
                        id="image"
                        accept="image/*"
                    /> */}
                <FileUpload></FileUpload>
            </FormRow>

            <FormRow>
                {/* type is an HTML attribute! */}
                <Button variant="contained"
                    color="primary"
                    type="submit"
                    disabled={isEditing}
                >
                    Save
                </Button>

                <Button variant="contained"
                    color="error"
                    type="reset"
                    onClick={onClose}
                >
                    Cancel
                </Button>
            </FormRow>
        </Form>
    );
}

export default EditProductForm
