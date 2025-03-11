// 광고 문의 보내기 페이지 스타일

import styled from "styled-components";

// 광고 문의 보내기, 안내사항 Wrapper
export const TopWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin: 25px 0 5px 20px;

  p {
    font-size: 14px;
    color: #5b5b5b;
  }
`;

// 하단 전체 Wrapper
export const MainWrapper = styled.div`
  border: 1px solid #bebebe;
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
`;

// 계좌 안내사항
export const AccountInfo = styled.div`
  width: 302px;
  border-left: 3px solid #3498db;
  padding: 3px 6px 3px 6px;
  margin-bottom: 9px;
  font-size: 14px;
  align-items: start;
`;
