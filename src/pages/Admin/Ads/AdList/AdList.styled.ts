// 관리자 광고 요청 목록 페이지 스타일

import styled from "styled-components";

export const TitleContainer = styled.div`
  padding: 20px;
`;

export const AdListContainer = styled.div`
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const AdItem = styled.div`
  padding: 9px 0 9px 12px;
  border: 1px solid #e8e8e8;
  border-left: 2px solid #3498db;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f5f5;
  }
`;
