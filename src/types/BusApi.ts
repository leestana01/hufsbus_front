/** 백엔드로부터 '정류장별 남은 정류장 수'를 조회할 때의 응답 타입 */
export type StationInfoType = {
    type: "stationInfo";
    data: {
      type: "down" | "up";
      routes: {
        routeNo: number;
        /** 남은 정류장 수(파란 지붕 기준 계산) */
        locaton: number;
      }[];
    }[];
  };
  
  /** 백엔드로부터 '남은 시간(또는 추정 정보)'를 조회할 때의 응답 타입 */
  export type TimeLeftType = {
    type: "timeLeft";
    data: (
      | {
          type: "up";
          routes: {
            routeNo: number;
            /** 남은 예정 시간(분) */
            time: number;
          }[];
        }
      | {
          type: "down";
          routes: {
            routeNo: number;
            data: {
              /** 어제 출발시간, 7일전 출발시간, 추정시간(estimate)은 하행용 */
              dayBefore: string;
              weekBefore: string;
              estimate: string; // 실제로는 UI 노출되지 않음
            };
          }[];
        }
    )[];
  };
  