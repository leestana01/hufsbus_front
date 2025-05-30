import styled from "styled-components";

// 전체 Wrppper
export const AdDurationWrapper = styled.div`
  padding-right: 10px;
  width: 310px;
`;

// 체크박스 Wrapper
export const CheckboxWrapper = styled.div`
  width: 305px;
  margin: 7px 0 0 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
`;

// 라벨 컴포넌트 (각 체크 항목)
export const DurationLabel = styled.label`
  display: flex;
  align-items: center;
  margin-right: 9px;
  position: relative;
  cursor: pointer;
  font-size: 16px;
  color: #555555;
`;

// 체크박스 (히든 처리)
export const CheckDuration = styled.input`
  position: absolute;
  opacity: 0;
  pointer-events: none;
`;

// 아이콘 Wrapper 
export const IconWrapper = styled.span`
  width: 20px;
  height: 20px;
  padding: 2.5px 0 0 1.5px;

  svg {
    width: 20px;
    height: 20px;
  }
`;
