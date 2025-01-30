import React, { useEffect, useState, useRef } from "react";
import { Container, InfoArea, CardList } from "./BusLocation.styled";
import { getStationInfo, getTimeLeft } from "../server/bus";
import { combineDownData, combineUpData } from "./utils/combineData";

import Tabs from "./components/Tabs";
import StationMap from "./components/StationMap/StationMap";
import UpBusList from "./components/BusRouteCard/UpBusList";
import DownBusList from "./components/BusRouteCard/DownBusList";

import KakaoAdFit from "../components/Ads/KakaoAdFit";
import Amomal from "../components/Ads/Amomal";
import { CombinedDownData, CombinedUpData } from "../server/combineBusData";
import GoogleAdsense from "../components/Ads/GoogleAdsense";

const DOWN_STATIONS = ["파란 지붕", "외대 기숙사", "모현 사거리", "외대 사거리"];
const UP_STATIONS = ["외대 사거리", "모현 사거리", "외대 기숙사", "외대 도서관", "파란 지붕"];

const REFRESH_TIME = 4;

const BusLocation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"up" | "down">("up");
  const [downData, setDownData] = useState<CombinedDownData[]>([]);
  const [upData, setUpData] = useState<CombinedUpData[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(REFRESH_TIME);

  const refreshIntervalRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);

  const fetchData = async () => {
    try {
      setIsFetching(true);
      const stationInfo = await getStationInfo();
      const timeLeft = await getTimeLeft();

      setDownData(combineDownData(stationInfo, timeLeft, DOWN_STATIONS));
      setUpData(combineUpData(stationInfo, timeLeft, UP_STATIONS));
    } catch (error) {
      console.error("데이터 조회 실패:", error);
    } finally {
      setIsFetching(false);
      setSecondsLeft(REFRESH_TIME);
    }
  };

  useEffect(() => {
    fetchData();

    refreshIntervalRef.current = window.setInterval(fetchData, 1000 * REFRESH_TIME);
    countdownIntervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => {
      if (refreshIntervalRef.current) clearInterval(refreshIntervalRef.current);
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    };
  }, []);

  return (
    <Container>
      <Tabs activeTab={activeTab} onTabClick={setActiveTab} />

      <KakaoAdFit />

      <div style={{ margin: "10px 0", textAlign: "center" }}>
        {isFetching ? (
          <div style={{ color: "red" }}>데이터 갱신 중...</div>
        ) : (
          <div>다음 갱신까지 {secondsLeft}초 남았습니다.</div>
        )}
      </div>

      <InfoArea>
        <StationMap
          direction={activeTab}
          stations={activeTab === "up" ? UP_STATIONS : DOWN_STATIONS}
          busData={activeTab === "up" ? upData : downData}
        />
        <CardList>
          {activeTab === "up" ? (
            <UpBusList data={upData} />
          ) : (
            <DownBusList data={downData} />
          )}
        </CardList>
      </InfoArea>

      <Amomal />
      <div style={{color:"gray", textAlign:"end", fontSize:"12px"}}>
        하단 배너 광고 문의 & 가격 협의 leestana01@naver.com
      </div>

      <GoogleAdsense />
    </Container>
  );
};

export default BusLocation;
