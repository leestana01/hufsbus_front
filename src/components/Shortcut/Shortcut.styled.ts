import styled from "styled-components";
import { Link } from "react-router-dom";

// 바로가기 리스트
export const ListDiv = styled.div`
  border: 1px solid #888888;
  background-color: #fff;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  color: #888888;
  font-size: 14px;
`;

// Link 기본 스타일 제거
export const StyledLink = styled(Link)`
  text-decoration: none;
`;

// 바로가기 타이틀
export const ShortcutTitle = styled.h1`
  font-size: 20px;
  font-weight: bold;
`;
