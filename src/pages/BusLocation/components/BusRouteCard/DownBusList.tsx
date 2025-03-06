// /src/pages/DownBusList.tsx
import React from "react";
import DownBusCard from "./DownBusCard";
import { DownTimeLeftType } from "../../../../types/BusApi";

interface Props {
  data: DownTimeLeftType[];
}

const DownBusList: React.FC<Props> = ({ data }) => {
  return (
    <>
      {data.map((bus) => (
        <DownBusCard
          key={bus.routeNo}
          bus={bus}
        />
      ))}
    </>
  );
};

export default DownBusList;
