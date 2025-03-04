import styled from "styled-components";

export const CardContainer = styled.div`
  border: 1px solid #ddd;
  background-color: #fff;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: start;
  gap: 10px;
`;

export const RouteTitle = styled.span`
  font-size: 16px;
  font-weight: bold;
`;

export const SmallText = styled.span`
  font-size: 14px;
  color: #888;
`;

export const Content = styled.div`
  font-size: 14px;
  line-height: 1.3;
`;