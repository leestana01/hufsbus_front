import styled from "styled-components";

export const ImageInputFormContainer = styled.div`
  width: 98%;
`;

export const Title = styled.p`
  font-size: 16px;
  color: #555555;
  margin-bottom: 8px;
`;

export const ImageInputWrapper = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  margin-bottom: 4px;
  gap: 8px;
`;

export const FileNameDisplay = styled.div`
  flex: 1;
  min-width: 0;
  border: 1px solid #bebebe;
  border-radius: 5px;
  padding: 9px;
  color: #B7B7B7;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
`;

export const ImageInput = styled.label`
  flex-shrink: 0;
  background: #fff;
  font-size: 14px;
  color: #404040;
  border: 1px solid #bebebe;
  border-radius: 5px;
  padding: 9px;
  display: inline-block;
  cursor: pointer;
  white-space: nowrap;
  box-sizing: border-box;

  input {
    display: none;
  }
`;


