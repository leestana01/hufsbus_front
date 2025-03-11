// 광고 개제 기간 컴포넌트 스타일

import styled from "styled-components";

// 전체 Wrppper
export const AdDrationWrapper = styled.div`
  padding-right: 10px;
  width: 310px;
`;

// 체크박스 Wrapper
export const AdDurationWrapper = styled.div`
  width: 305px;
  margin: 7px 0 0 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: center;

  label {
    display: flex;
    align-items: center;
    font-size: 16px;
    color: #555555;
  }
`;

export const CheckDuration = styled.input`
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid #b2b2b2;
  border-radius: 3px;
  margin-right: 10px;

  :hover {
    cursor: pointer;
  }

  &:checked {
    border-color: #3498db;
  }

  &:checked::after {
    content: url("../../src/assets/checked.svg");
  }
`;
