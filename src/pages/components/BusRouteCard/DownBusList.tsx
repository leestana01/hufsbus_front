// /src/pages/DownBusList.tsx
import React from "react";
import BusRouteCard from "./BusRouteCard";

interface DownBus {
  routeNo: number;
  locaton: number; 
  dayBefore: string;
  weekBefore: string;
  estimate: string; // UI에 노출X
}

interface Props {
  data: DownBus[];
}

const DownBusList: React.FC<Props> = ({ data }) => {
  return (
    <>
      {data.map((bus) => (
        <BusRouteCard
          key={bus.routeNo}
          direction="down"
          data={{
            routeNo: bus.routeNo,
            locaton: bus.locaton,
            dayBefore: bus.dayBefore,
            weekBefore: bus.weekBefore,
            estimate: bus.estimate
          }}
        />
      ))}
    </>
  );
};

export default DownBusList;
