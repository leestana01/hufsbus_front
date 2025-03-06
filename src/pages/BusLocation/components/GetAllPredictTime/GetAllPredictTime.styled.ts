import styled from "styled-components";

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: #fff;
  width: 90%;
  max-width: 500px;
  border-radius: 8px;
  overflow: hidden;
`;

export const ModalHeader = styled.div`
  padding: 16px;
  font-size: 18px;
  font-weight: bold;
  position: relative;
  border-bottom: 1px solid #eaeaea;
`;

export const ModalCloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 16px;
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
`;

export const ModalBody = styled.div`
  padding: 16px;
  max-height: 60vh;
  overflow-y: auto;
`;

export const ModalFooter = styled.div`
  padding: 16px;
  border-top: 1px solid #eaeaea;
  text-align: right;
`;

export const Button = styled.button`
  padding: 10px 16px;
  background-color: red;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
`;

export const TabContainer = styled.div`
  display: flex;
  justify-content: space-around;
  margin-bottom: 16px;
`;

interface TabButtonProps {
  active: boolean;
}

export const TabButton = styled.button<TabButtonProps>`
  flex: 1;
  padding: 8px;
  background: ${({ active }) => (active ? "red" : "#f0f0f0")};
  color: ${({ active }) => (active ? "#fff" : "#000")};
  border: none;
  border-radius: 4px;
  margin: 0 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: ${({ active }) => (active ? "bold" : "none")};
`;

export const BusListContainer = styled.div`
  margin-bottom: 16px;
`;

export const TimeItem = styled.div<{ highlight: boolean }>`
  padding: 8px;
  margin: 4px 0;
  border-radius: 4px;
  background: ${({ highlight }) => (highlight ? "#ffecb3" : "#f9f9f9")};
  font-weight: ${({ highlight }) => (highlight ? "bold" : "normal")};
  text-align: center;
`;

export const RouteNoTitle = styled.h3`
  text-align: center;
  margin: 10px 0px;
  font-size: 20px;
  font-weight: bold;
  color: rosybrown;
`