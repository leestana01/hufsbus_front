import styled from "styled-components";

export const Title = styled.p`
  font-size: 16px;
  color: #555555;
`;

export const ImageInputWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 4px;

    div {
        border: 1px solid #bebebe;
        border-radius: 5px;
        padding: 9px 0px 9px 9px;
        width: 231px;
        margin: 5px 0 10px 8px;
        color: #B7B7B7;
        font-size: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
`

export const ImageInput = styled.label`
  background: #fff;
  font-size: 14px;
  color: #404040;
  border: 1px solid #bebebe;
  border-radius: 5px;
  padding: 9px;
  display: inline-block;
  margin: 5px 0 10px 0;
  
  :hover {
    cursor: pointer;
  }

  input {
    display: none;
  }
`;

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

  /* 나중에 설정 */
  :focus {
    outline: none !important;
  }

  ::placeholder {
    color: #b4b4b4;
  }
`;
