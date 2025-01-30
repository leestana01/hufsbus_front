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

interface StationMapProps {
  direction: "up" | "down";
  stations: string[];
  busData: { routeNo: number; locaton: number }[];
}

const StationMap: React.FC<StationMapProps> = ({ direction, stations, busData }) => {
  // 어떤 station 인덱스에 어떤 bus 번호들이 있는지 집계
  const busesAtStation: Record<number, number[]> = {};
  busData.forEach((bus) => {
    const idx = bus.locaton;
    if (!busesAtStation[idx]) {
      busesAtStation[idx] = [];
    }
    busesAtStation[idx].push(bus.routeNo);
  });

  console.table(busData);
  return (
    <StationMapContainer>
      <StationTitle>
        {direction === "up" ? "상행 노선" : "하행 노선"} {"(---->)"}
      </StationTitle>
      <StationList>
        <StationConnector />
        {stations.map((st, i) => (
          <StationItem key={i}>
            {st}
            {/* 만약 i 인덱스에 버스가 있다면 빨간 뱃지 표시 (여러 버스 가능) */}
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
