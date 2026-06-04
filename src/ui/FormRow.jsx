import styled from "@emotion/styled";
import { Typography } from "@mui/material";

const StyledFormRow = styled.div`
    display: grid;
    align-items: center;
    grid-template-columns: 24rem 1fr 1.2fr;
    gap: 0rem;
    padding: 1.2rem 0;
    &:last-child {
        padding-bottom: 0;
    }

    &:not(:last-child) {
        border-bottom: 1px solid var(--color-grey-100);
    }

    &:has(button) {
        display: flex;
        justify-content: center;
        gap: 1.2rem;
    }
    `;
    const Label = styled.label`
    font-weight: 500;
    width:50%;
    `;

    const Error = styled.span`
    font-size: 1rem;
    color: red;
    `;

function FormRow({ label, error, children,style }) {
    return (
        // <div style={{
        //     display: "grid",
        //     alignItems: "center",
        //     gridTemplateColumns: "24rem 1fr 1.2f",
        //     gap: "2.4rem",
        //     padding: "1.2rem 0",
        // }}>
        <StyledFormRow style={style}>
            {label && <Label style={{fontSize:'1.2rem'}} htmlFor={children.props?.id}>{label}</Label>}
            {children}
            {/* {error && <span style={{ fontSize: "1.4rem", color: "red" }}>{error}</span>} */}
            <Error>{error}</Error>
            {/* <Typography color="error">{error}</Typography> */}
        </StyledFormRow>
        // </div>
    )
}

export default FormRow
