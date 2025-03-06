import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  min-height: calc(100vh - 60px);
  padding: 16px;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Tabs = styled.div`
  display: flex;
  gap: 4px;
  justify-content: center;
`;

export const TabButton = styled.button<{ active?: boolean }>`
  flex: 1;
  border: none;
  border-radius: 8px;
  padding: 10px 0;
  font-size: 16px;
  background-color: ${(props) => (props.active ? "#3498db" : "#f1f1f1")};
  color: ${(props) => (props.active ? "#fff" : "#333")};
  cursor: pointer;
`;

export const InfoArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
