export type UpDirectionData = {
  routeNo: number; // 노선 번호
  locaton: number; // 구간 위치
  time: number;    // 도착까지 남은 시간 (분 단위)
};

export type DownDirectionData = {
  routeNo: number;  // 노선 번호
  locaton: number;  // 구간 위치
  dayBefore: string; // 어제 출발시간
  weekBefore: string; // 7일 전 출발시간
  estimate: string;
};

export type BusDataProps = UpDirectionData | DownDirectionData;