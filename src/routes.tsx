import { createBrowserRouter } from "react-router-dom";
import Mobile from "./components/Mobile/Mobile";
import BusLocation from "./pages/BusLocation/BusLocation";
import FAQ from "./pages/FAQ/FAQ"
import AdApply from "./pages/AdApply/AdApply";
import Request from "./pages/Request/Request";

export default createBrowserRouter([
    {
        path: '',
        element: <Mobile />,
        children: [
            {
                path: '',
                element: <BusLocation />
            },
            {
                path: 'advertise/apply', // 광고 페이지 Route
                element: <AdApply/>
            },
            {
                path: 'faq', // FAQ 페이지 Route
                element: <FAQ/>
            },
            {
                path: 'request', // 문의하기 페이지 Route
                element: <Request/>
            }
            
        ]
    }
]);