import { createBrowserRouter } from "react-router-dom";
import Mobile from "./components/Mobile/Mobile";
import BusLocation from "./pages/BusLocation/BusLocation";

export default createBrowserRouter([
    {
        path: '',
        element: <Mobile />,
        children: [
            {
                path: '',
                element: <BusLocation />
            }
        ]
    }
]);