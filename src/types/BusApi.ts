export type BusArrivalInfo = {
  routeNo : string,
  time: number,
  location: number
}

export type StationInfoType = {
  type: "stationInfo",
  data: {
    up: BusArrivalInfo[],
    down: BusArrivalInfo[]
  };
};

export type UpTimeLeftType = {
  routeNo: string,
  time: number,
  location: number,
}

export type DownTimeLeftType = {
  routeNo: string,
  data: {
    dayBefore: string,
    weekBefore: string,
    estimate: string
  };
}

export type TimeLeftType = {
  type: "timeLeft";
  data: (
    | {
        type: "up";
        routes: UpTimeLeftType[];
      }
    | {
        type: "down";
        routes: DownTimeLeftType[];
      }
  )[];
};


export interface PredictedDownTimesForAll {
  predictedDownTimes: Record<string, string[]>;
}

export interface PredictedDownTimesForBus {
  predictedDownTimes: string[];
  routeNo: string;
}