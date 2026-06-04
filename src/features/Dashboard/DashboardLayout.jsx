import CategoriesChart from "./CategoriesChart";
import SalesChart from "./SalesChart";
import Stats from "./Stats"
import styled from "@emotion/styled";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
//   grid-template-rows: auto 34rem auto;
  grid-template-rows: auto auto auto;
  gap: 2.4rem;
`;

function DashboardLayout() {
    return (
        <StyledDashboardLayout>
            <Stats></Stats>
            <SalesChart></SalesChart>
            <CategoriesChart  confirmedStays={
                [{ numNights: 5 }, { numNights: 1 }, { numNights: 2 }, { numNights: 3 }, { numNights: 4 }, { numNights: 10 }, { numNights: 8 }, { numNights: 21 }]}>
            </CategoriesChart>
        </StyledDashboardLayout>
    )
}

export default DashboardLayout
