import { CombinedDownData, CombinedUpData } from "../../server/combineBusData";
import { StationInfoType, TimeLeftType } from "../../types/BusApi";
import { adjustLocation } from "./adjustLocation";

export const combineDownData = ( stationInfo: StationInfoType, timeLeft: TimeLeftType, DOWN_STATIONS: string[] ): CombinedDownData[] => {
  const downStation = stationInfo.data.find((d) => d.type === "down");
  const downTime = timeLeft.data.find((t) => t.type === "down");

  if (!downStation || !downTime) return [];

  return downTime.routes.map((dt) => {
    const timeRoute = downStation.routes.find((ds) => ds.routeNo === dt.routeNo);
    return {
      routeNo: dt.routeNo,
      locaton: adjustLocation(timeRoute?.locaton || 999, DOWN_STATIONS),
      dayBefore: dt.data.dayBefore ?? "-",
      weekBefore: dt.data.weekBefore ?? "-",
      estimate: dt.data.estimate ?? "-",
    };
  });
};

export const combineUpData = (stationInfo: StationInfoType, timeLeft: TimeLeftType, UP_STATIONS: string[]) : CombinedUpData[] => {
    const upStation = stationInfo.data.find((d) => d.type === "up");
    const upTime = timeLeft.data.find((t) => t.type === "up");

    let combinedUp: CombinedUpData[] = [];
    if (upStation && upTime && "routes" in upTime) {
      combinedUp = upStation.routes.map((us) => {
        const timeRoute = upTime.routes.find((ur) => ur.routeNo === us.routeNo);
        return {
          routeNo: us.routeNo,
          locaton: adjustLocation(us.locaton, UP_STATIONS), // location 변환
          time: timeRoute?.time ?? 0,
        };
      });
    }
    return combinedUp;
  }