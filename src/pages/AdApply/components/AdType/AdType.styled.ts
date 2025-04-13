// 광고 타입 드롭다운 스타일

import styled from 'styled-components';

export const DropdownContainer = styled.div`
  position: relative;
  width: 100%;
  margin-top: 10px;
`;

export const DropdownButton = styled.button`
  width: 350px;
  padding: 10px 15px;
  border: 1px solid #BEBEBE;
  border-radius: 4px;
  background-color: white;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #B7B7B7;
  
  &:hover {
    border-color: #999;
  }
`;

export const DropdownList = styled.ul<{ $isOpen: boolean }>`
  position: absolute;
  top: 100%;
  left: 0;
  width: 348px;
  max-height: 200px;
  overflow-y: auto;
  background-color: white;
  border: 1px solid #BEBEBE;
  border-radius: 4px;
  margin-top: 5px;
  font-size: 14px;
  padding: 0;
  list-style: none;
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  z-index: 1000;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const DropdownItem = styled.li`
  padding: 10px 15px;
  cursor: pointer;
  color: #333;
  
  &:hover {
    background-color: #f5f5f5;
  }
`;
