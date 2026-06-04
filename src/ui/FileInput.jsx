import styled from "@emotion/styled";

// const FileInput = styled.input.attrs({ type: "file" })`
const FileInput = styled.input`
  font-size: 1rem;
  border-radius: var(--border-radius-sm);

  &::file-selector-button {
    font: inherit;
    font-weight: 500;
    padding: 0.8rem 1.2rem;
    margin-right: 1.2rem;
    border-radius: 0.5rem;
    border: none;
    color: white;
    background-color: rgb(46 125 50);
    cursor: pointer;
    transition: color 0.2s, background-color 0.2s;

    &:hover {
      background-color: darkgreen;
    }
  }
`;

export default FileInput;
