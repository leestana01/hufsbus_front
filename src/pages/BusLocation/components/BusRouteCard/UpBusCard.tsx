import React from "react";
import { CardContainer, Header, RouteTitle, SmallText } from "./BusRouteCard.styled";
import { UpTimeLeftType } from "../../../../types/BusApi";

type Props = {
  data: UpTimeLeftType;
};

const UpBusCard: React.FC<Props> = ({data}) => {
  return (
    <CardContainer>
      <Header>
        <RouteTitle>
          {data.routeNo}번 (외대방면)
        </RouteTitle>
        <SmallText>남은 정류장 : {data.location}개</SmallText>
      </Header>
      <>
        {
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

export default UpBusCard;
