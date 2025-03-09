// 문의 및 버그 제보하기 바로가기

import styled from "styled-components";

export const ContactWrapper = styled.div`
  border: 1px solid black;
  background-color: #fff;
  border-radius: 8px;
  padding: 12px;
  margin: 0 20px 0 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: left;
  gap: 6px;
  margin-top: 10px;
  font-size: 14px;

  button {
    width: 325px;
    height: 37px;
    outline: none;
    border: 1px solid #3498db;
    border-radius: 5px;
    color: #3498db;
    font-weight: bold;
    background: #fff;
    cursor: pointer;
  }

  p {
    padding-bottom: 5px;
  }
`;
