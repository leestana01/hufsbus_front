import React from "react";
import { CardContainer, Content, Header, RouteTitle } from "./BusRouteCard.styled";
import { DownTimeLeftType } from "../../../../types/BusApi";

type Props = {
  bus: DownTimeLeftType;
};

// 시간 포맷팅 함수
const formatTime = (time: string) => {
  const date = new Date(time);
  if (isNaN(date.getTime())) return "-시 -분"
  const hours = date.getHours().toString();
  const minutes = date.getMinutes().toString();
  return `${hours}시 ${minutes}분`;
};

const BusRouteCard: React.FC<Props> = ({bus}) => {

  return (
    <CardContainer>
      <Header>
        <RouteTitle>
          {bus.routeNo}번 (외사 방면)
        </RouteTitle>
        <Content>
          <>
            <div>어제 출발시간: {formatTime(bus.data.dayBefore)}</div>
            <div>7일 전 출발시간: {formatTime(bus.data.weekBefore)}</div>
            <div style={{ fontWeight: "bold" }}>가까운 예상 출발시간: {formatTime(bus.data.estimate)}</div>
          </>
        </Content>
      </Header>
    </CardContainer>
  );
};

export default BusRouteCard;
