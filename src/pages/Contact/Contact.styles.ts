import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;

  p {
    margin: 20px 0 0 20px;
    color: #555555;
    font-size: 16px;
  }

  div {
    display: flex;
    justify-content: center;
  }
`;

export const ContactContent = styled.textarea`
  resize: none;
  height: 260px;
  font-size: 18px;
  overflow-y: auto;
  border-radius: 8px;
  border: 1px solid #bebebe;
  padding: 12px;
  margin: 15px 20px 0 20px;

  /* 나중에 설정 */
  :focus {
    outline: none !important;
  }

  ::placeholder {
    color: #b4b4b4;
  }
`;

export const EmailInput = styled.input`
  border-radius: 8px;
  border: 1px solid #bebebe;
  font-size: 18px;
  padding: 12px;
  margin: 10px 20px 0 20px;

  ::placeholder {
    color: #b4b4b4;
  }
`;
