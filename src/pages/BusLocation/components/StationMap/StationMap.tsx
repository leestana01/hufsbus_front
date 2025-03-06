import React from "react";
import {
  StationMapContainer,
  StationList,
  StationConnector,
  StationItem,
  StationTitle,
  BusBadge,
  BusNotExistTest,
} from "./StationMap.styled";
import { BusArrivalInfo } from "../../../../types/BusApi";

interface StationMapProps {
  direction: "up" | "down";
  busData: BusArrivalInfo[];
}

const STATIONS = {
  down: ["파란 지붕", "외대 기숙사", "모현 사거리", "외대 사거리"],
  up: ["외대 사거리", "모현 사거리", "외대 기숙사", "외대 도서관", "파란 지붕"]
}

const StationMap: React.FC<StationMapProps> = ({ direction, busData }) => {
  busData = busData.filter(bus => (bus.location < STATIONS[direction].length))
  
  // 어떤 station 인덱스에 어떤 bus 번호들이 있는지
  const busesAtStation: Record<number, string[]> = {};
  busData
    .forEach((bus) => {
      const location = (STATIONS[direction].length - 1) - bus.location
      if (!busesAtStation[location]) {
        busesAtStation[location] = [];
      }
      busesAtStation[location].push(bus.routeNo);
    });

  return (
    <StationMapContainer>
      <StationTitle>
        {direction === "up" ? "상행 노선" : "하행 노선"} {"(---->)"}
      </StationTitle>
      <StationList>
        <StationConnector />
        {STATIONS[direction].map((st, i) => (
          <StationItem key={i}>
            {st}
            {/* i 인덱스에 버스가 있으면 빨간 뱃지 표시 */}
            {busesAtStation[i]?.map((routeNo) => (
                <div>
                    <BusBadge key={routeNo}>{routeNo}</BusBadge>
                </div>
            ))}
          </StationItem>
        ))}
      </StationList>
      {
        busData.length === 0 && 
        <BusNotExistTest>현재 구간 내 버스가 없습니다.</BusNotExistTest>
      }
    </StationMapContainer>
  );
};

export default StationMap;
