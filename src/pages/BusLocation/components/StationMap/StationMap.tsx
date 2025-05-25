import React from "react";
import {
  StationMapContainer,
  StationTitle,
  StationTrack,
  StationConnector,
  TrackItem,
  DotContainer,
  StationDot,
  StationArrow,
  LabelRow,
  LabelItem,
  BadgeRow,
  BadgeWrapper,
  BadgeGroup,
  BusBadge,
  BusNotExistText,
} from "./StationMap.styled";

export interface BusArrivalInfo {
  location: number;  // 0-based
  routeNo: string;
}

interface StationMapProps {
  direction: "up" | "down";
  busData: BusArrivalInfo[];
}

const STATIONS: Record<"up" | "down", string[]> = {
  up: ["외대\n사거리", "모현\n사거리", "외대\n기숙사", "외대\n도서관", "파란 지붕"],
  down: ["파란 지붕", "외대\n기숙사", "모현\n사거리", "외대\n사거리"],
};

const StationMap: React.FC<StationMapProps> = ({ direction, busData }) => {
  const stations = STATIONS[direction];

  // 유효 버스만
  const validBuses = busData.filter(
    (b) => b.location >= 0 && b.location < stations.length
  );

  // 인덱스별 버스 모음
  const busesAt: Record<number, string[]> = {};
  validBuses.forEach((b) => {
    const idx =
      direction === "up"
        ? stations.length - 1 - b.location
        : b.location;
    if (!busesAt[idx]) busesAt[idx] = [];
    busesAt[idx].push(b.routeNo);
  });

  const hasBus = Object.keys(busesAt).length > 0;

  return (
    <StationMapContainer>
      <StationTitle>
        {direction === "up" ? "상행 노선" : "하행 노선"}
      </StationTitle>

      <StationTrack>
        <StationConnector />
        {stations.map((name, idx) => {
          const active = !!busesAt[idx]?.length;
          return (
            <TrackItem key={idx}>
              <DotContainer isActive={active}>
                <StationDot isActive={active} />
                <StationArrow isActive={active} />
              </DotContainer>
            </TrackItem>
          );
        })}
      </StationTrack>

      {/* 레이블은 별도 행으로 분리 */}
      <LabelRow>
        {stations.map((name, idx) => {
          const active = !!busesAt[idx]?.length;
          return (
            <LabelItem key={idx} isActive={active}>
              {name}
            </LabelItem>
          );
        })}
      </LabelRow>

      {/* 배지 행 */}
      {hasBus ? (
        <BadgeRow>
          {stations.map((_, idx) => (
            <BadgeWrapper key={idx}>
              {busesAt[idx] && (
                <BadgeGroup>
                  {busesAt[idx].map((no) => (
                    <BusBadge key={no}>{no}</BusBadge>
                  ))}
                </BadgeGroup>
              )}
            </BadgeWrapper>
          ))}
        </BadgeRow>
      ) : (
        <BusNotExistText>현재 구간 내 버스가 없습니다.</BusNotExistText>
      )}
    </StationMapContainer>
  );
};

export default StationMap;