import styled from "styled-components";

/** 간단히 정류장 순서를 표시하는 컨테이너 */
export const StationMapContainer = styled.div`
  padding: 10px;
  background-color: #fafafa;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

export const StationTitle = styled.h4`
  margin: 0 0 8px 0;
  font-size: 16px;
`;

export const StationList = styled.div`
  position: relative;
  display: flex;
  justify-content: space-around;
  align-items: center;
  margin-top: 12px;
`;

export const StationConnector = styled.div`
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 2px;
  background-color: #ccc;
  z-index: -1;
`;

export const StationItem = styled.div<{ isActive?: boolean }>`
  position: relative;
  z-index: 2; /* connector는 뒤에 깔림 */
  
  /* 공백단위로 줄바꿈 허용 (글자가 깨지지 않도록) */
  white-space: normal;
  word-break: keep-all;

  background-color: ${(props) => (props.isActive ? "#d1f7d1" : "transparent")};
  border: ${(props) => (props.isActive ? "1px solid #4caf50" : "none")};
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 14px;
  text-align: center;
`;

/** 가상 정류장에 버스 번호를 빨간 뱃지 형태로 표시 */
export const BusBadge = styled.span`
  display: inline-block;
  margin-top: 4px;
  margin-left: 4px; /* 버스가 여러 대 있으면 숫자 간격 확보 */
  padding: 2px 4px;
  background-color: red;
  color: #fff;
  border-radius: 4px;
  font-size: 12px;
`;

export const BusNotExistTest = styled.p`
  margin-top: 10px;
  color: darkred;
  text-align: center;
`