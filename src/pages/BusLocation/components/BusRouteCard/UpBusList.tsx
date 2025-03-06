// /src/pages/UpBusList.tsx
import { UpTimeLeftType } from "../../../../types/BusApi";
import NoBusAvailable from "./NoBusAvailable";
import UpBusCard from "./UpBusCard";

interface Props {
  data: UpTimeLeftType[];
}

const UpBusList: React.FC<Props> = ({ data }) => {
  return (
    <>
      {
        ( data.length > 0 ?
          (
            data.map((bus) => 
              <UpBusCard
                key={bus.routeNo}
                data={{
                  routeNo: bus.routeNo,
                  location: bus.location,
                  time: bus.time,
                }}
              />)
          ) : (
            <NoBusAvailable />
          )
        )
      }
      
    </>
  );
};

export default UpBusList;
