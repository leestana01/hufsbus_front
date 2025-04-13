import styled from "styled-components";

export const StyledTextArea = styled.textarea`
  resize: none;
  width: 305px;
  height: 60px;
  padding: 10px 0 0 10px;
  font-size: 14px;
  overflow-y: auto;
  border-radius: 5px;
  border: 1px solid #bebebe;
  margin: 5px 0 10px 0;

  &:focus {
    outline: none;
    border-color: #3498db;
  }

  ::placeholder {
    color: #b4b4b4;
  }
`;