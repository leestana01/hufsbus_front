import styled from "styled-components";

export const InputArea = styled.input`
  margin: 5px 0 10px 0;
  width: 305px;
  height: 30px;
  font-size: 14px;
  border: 1px solid #bebebe;
  border-radius: 5px;
  padding-left: 10px;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;
