import styled from "@emotion/styled";

const StyledStat = styled.div`
  /* Box */
  background-color:  #7eb2ea1a;
  // border: 1px solid #586879c0;
  border-radius: .8rem ;
  
  padding: 1.6rem;
  display: grid;
  grid-template-columns: 6.4rem 1fr;;
  grid-template-rows: 3.4rem auto;
  column-gap: 1.6rem;
  // row-gap: 0.4rem;
  // align-items:center;
`;

const Icon = styled.div`
  grid-row: 1 / -1;
  aspect-ratio: 1;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  /* Make these dynamic, based on the received prop */
  background-color:${(props) => props.color};

  & svg {
    width: 2.5rem;
    height: 2.5rem;
    color: #1d2834ff;
  }
`;

const Title = styled.p`
  align-self: start;
  font-size: 1.2rem;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  // font-weight: 600;
  color: #5baaffb3;
  margin-top: auto;
`;

const Value = styled.p`
  font-size: 2rem;
  line-height: 1;
  font-weight: 500;
  margin-top: 1vh;
  margin-left: 1vw;
  font-family:serif;
`;

function Stat({ icon, title, value, color }) {
  return (
    <StyledStat>
      <Icon color={color}>{icon}</Icon>
      <Title>{title}</Title>
      <Value>{value}</Value>
    </StyledStat>
  );
}

export default Stat;
