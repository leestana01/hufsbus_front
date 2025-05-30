import React, { useEffect, useState, useRef } from "react";
import { Container, InfoArea, CardList } from "./BusLocation.styled";
import { getStationInfo, getTimeLeft } from "../../server/bus";

import Tabs from "./components/Tabs";
import StationMap from "./components/StationMap/StationMap";
import UpBusList from "./components/BusRouteCard/UpBusList";
import DownBusList from "./components/BusRouteCard/DownBusList";

import KakaoAdFit from "../../components/Ads/KakaoAdFit";
import GoogleAdsense from "../../components/Ads/GoogleAdsense";
import {
  BusArrivalInfo,
  DownTimeLeftType,
  UpTimeLeftType,
} from "../../types/BusApi";
import GetAllPredictTime from "./components/GetAllPredictTime/GetAllPredictTime";
import AdBanner from "./components/AdBanner/AdBanner";
import Shortcut from "../../components/Shortcut/Shortcut";
import NoticeBar from "./components/NoticeBar/NoticeBar";

const REFRESH_TIME = 4;

const BusLocation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"up" | "down">("up");

  const [downStationData, setDownStationData] = useState<BusArrivalInfo[]>([]);
  const [upStationData, setUpStationData] = useState<BusArrivalInfo[]>([]);

  const [downTimeLeftData, setDownTimeLeftData] = useState<DownTimeLeftType[]>(
    []
  );
  const [upTimeLeftData, setUpTimeLeftData] = useState<UpTimeLeftType[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(REFRESH_TIME);

  const refreshIntervalRef = useRef<number | null>(null);
  const countdownIntervalRef = useRef<number | null>(null);

  const fetchData = async () => {
    try {
      const stationInfo = await getStationInfo();
      const timeLeftInfo = await getTimeLeft();

      setDownStationData(stationInfo.data.down);
      setUpStationData(stationInfo.data.up);
      setDownTimeLeftData(
        timeLeftInfo.data.find((t) => t.type === "down")?.routes || []
      );
      setUpTimeLeftData(
        timeLeftInfo.data.find((t) => t.type === "up")?.routes || []
      );
    } catch (error) {
      console.error("데이터 조회 실패:", error);
    } finally {
      setSecondsLeft(REFRESH_TIME);
    }
  };

  useEffect(() => {
    fetchData();

    refreshIntervalRef.current = window.setInterval(
      fetchData,
      1000 * REFRESH_TIME
    );
    countdownIntervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => {
      if (refreshIntervalRef.current) clearInterval(refreshIntervalRef.current);
      if (countdownIntervalRef.current)
        clearInterval(countdownIntervalRef.current);
    };
  }, []);

  return (
    <Container>
      <Tabs activeTab={activeTab} onTabClick={setActiveTab} />
      <KakaoAdFit />
      <NoticeBar />
      <InfoArea>
        <StationMap
          direction={activeTab}
          busData={activeTab === "up" ? upStationData : downStationData}
          secondsLeft={secondsLeft}
        />
        {activeTab === "down" && <GetAllPredictTime />}

        <AdBanner />
        <div style={{ color: "gray", textAlign: "end", fontSize: "12px" }}>
          배너 광고 문의 & 가격 협의 leestana01@naver.com
        </div>

        <CardList>
          {activeTab === "up" ? (
            <UpBusList data={upTimeLeftData} />
          ) : (
            <DownBusList data={downTimeLeftData} />
          )}
        </CardList>
      </InfoArea>
      <Shortcut />
      <GoogleAdsense />
    </Container>
  );
};

export default BusLocation;
