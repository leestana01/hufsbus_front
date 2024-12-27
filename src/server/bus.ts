// /src/server/bus.ts
import { StationInfoType, TimeLeftType } from "../types/BusApi";
import axiosInstance from "./axiosInstance";

// ==================== mock 데이터 ==================== //
export const mockStationInfo: StationInfoType = {
  type: "stationInfo",
  data: [ { type: "down", routes: [] }, { type: "up", routes: [] } ]
};

export const mockTimeLeft: TimeLeftType = {
  type: "timeLeft",
  data: [ { type: "down", routes: [] }, { type: "up", routes: [] } ]
};

// ==================== 실제 export 함수들 ==================== //

// 정류장 정보 조회
export const getStationInfo = async (): Promise<StationInfoType> => {
    return (await axiosInstance.get('/api/bus/stationInfo')).data;
};

// 남은 시간(또는 어제/7일전 시간 등) 조회
export const getTimeLeft = async (): Promise<TimeLeftType> => {
    return (await axiosInstance.get('/api/bus/timeLeft')).data;
};
