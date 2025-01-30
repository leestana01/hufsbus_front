import React from "react";
import { CardContainer, Content, Header, RouteTitle, SmallText } from "./BusRouteCard.styled";
import { DownDirectionData, UpDirectionData } from "../../../types/BusDataProps";

/** 상행 노선은 (0)외대 사거리 -> (1)모현 사거리 -> (2)외대 기숙사 -> (3)외대 도서관 -> (4)파란 지붕 */
const UP_STATIONS = [ "외대 사거리", "모현 사거리", "외대 기숙사", "외대 도서관", "파란 지붕" ];

/** 하행 노선은 (0)파란 지붕 -> (1)외대 기숙사 -> (2)모현 사거리 -> (3)외대 사거리 */
const DOWN_STATIONS = [ "파란 지붕", "외대 기숙사", "모현 사거리", "외대 사거리" ];

type Props = {
  direction: "up" | "down";
  data: UpDirectionData | DownDirectionData;
};

// 시간 포맷팅 함수
const formatTime = (time: string) => {
  const date = new Date(time);
  if (isNaN(date.getTime())) return "-시 -분"
  const hours = (date.getHours() % 12).toString();
  const minutes = date.getMinutes().toString();
  return `${hours}시 ${minutes}분`;
};

const BusRouteCard: React.FC<Props> = ({ direction, data }) => {
  const getStationName = (dir: "up" | "down", location: number) => {
    const stations = dir === "up" ? UP_STATIONS : DOWN_STATIONS;
    return stations[location] ?? "없음";
  };

  const isDownDirection = direction === "down";
  const stationName = getStationName(direction, data.locaton);

  return (
    <CardContainer>
      <Header>
        <RouteTitle>
          {data.routeNo}번 ({isDownDirection ? "하행" : "상행"})
        </RouteTitle>
        <Content>
          {isDownDirection ? (
            <>
              {"dayBefore" in data && "weekBefore" in data && (
                <>
                  <div>어제 출발시간: {formatTime(data.dayBefore)}</div>
                  <div>7일 전 출발시간: {formatTime(data.weekBefore)}</div>
                  <div style={{ fontWeight: "bold" }}>예상 출발시간: {formatTime(data.estimate)}</div>
                </>
              )}
            </>
          ) : (
            <SmallText>구간 내 위치: {stationName}</SmallText>
          )}
        </Content>
      </Header>
      <>
        {/* UpDirectionData일 경우 */}
        {
          "time" in data && 
          (data.time > 0 ? (
            <span>
              <span 
                style={{ 
                  color: data.time <= 4 ? "red" : "darkgray", 
                  fontWeight: "bold"
                }}
              >
                {`${data.time}분`}
              </span>
              {` 후 외사 진입`}
            </span>
          ) : (
            "도착 정보 없음"
          ))
        }
      </>
    </CardContainer>
  );
};

export default BusRouteCard;
