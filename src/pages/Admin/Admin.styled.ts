// 관리자 메인 페이지 스타일

import styled from "styled-components";

export const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 2rem;
  width: 100%;
  max-width: 500px;
`;

export const NavButton = styled.button`
  padding: 1rem;
  font-size: 1.1rem;
  background: white;
  border: 1px solid #3498DB;
  color: #3498DB;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background:rgb(191, 222, 255);
    color:rgb(64, 64, 64);
  }
`;