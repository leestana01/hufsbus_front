// /src/server/bus.ts
import { PredictedDownTimesForAll, PredictedDownTimesForBus, StationInfoType, TimeLeftType } from "../types/BusApi";
import axiosInstance from "./axiosInstance";

// 정류장 정보 조회
export const getStationInfo = async (): Promise<StationInfoType> => {
    return (await axiosInstance.get('/api/bus/stationInfo')).data;
};

// 남은 시간(또는 어제/7일전 시간 등) 조회
export const getTimeLeft = async (): Promise<TimeLeftType> => {
    return (await axiosInstance.get('/api/bus/timeLeft')).data;
};

// 예상 출발 시간
export const getPredictedDepartureTimeForAll = async (): Promise<PredictedDownTimesForAll> => {
  return (await axiosInstance.get('/api/bus/predicted/all')).data; 
};

// 예상 도착 시간
export const getPredictedDepartureTimeForBus = async (routeNo: string): Promise<PredictedDownTimesForBus> => {
  return (await axiosInstance.get(`/api/bus/predicted/${routeNo}`)).data;
};
