// /src/pages/UpBusList.tsx
import React from "react";
import BusRouteCard from "./BusRouteCard";

interface UpBus {
  routeNo: number;
  locaton: number;
  time: number;
}

interface Props {
  data: UpBus[];
}

const UpBusList: React.FC<Props> = ({ data }) => {
  return (
    <>
      {data.map((bus) => (
        <BusRouteCard
          key={bus.routeNo}
          direction="up"
          data={{
            routeNo: bus.routeNo,
            locaton: bus.locaton,
            time: bus.time,
          }}
        />
      ))}
    </>
  );
};

export default UpBusList;
