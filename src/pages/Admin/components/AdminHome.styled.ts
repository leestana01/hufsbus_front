// 관리자 홈으로 가는 컴포넌트 스타일
import styled from "styled-components";

export const HomeButton = styled.button`
  color: #888888;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 15px;

  svg {
    width: 20px;
    height: 20px;
  }
`;

export const HomeButtonContainer = styled.div`
  display: flex;
  align-items: center;
`;
