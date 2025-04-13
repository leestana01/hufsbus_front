import { createBrowserRouter } from "react-router-dom";
import Mobile from "./components/Mobile/Mobile";
import BusLocation from "./pages/BusLocation/BusLocation";
import FAQ from "./pages/FAQ/FAQ"
import AdApply from "./pages/AdApply/AdApply";
import Contact from "./pages/Contact/Contact";
import Admin from "./pages/Admin/Admin";
import Notice from "./pages/Admin/Notice/Notice";
import Ads from "./pages/Admin/Ads/AdList/AdList";
import AdConfirm from "./pages/Admin/Ads/AdConfirm/AdConfirm";
import AdWeb from "./pages/Admin/Ads/AdEdit/AdWeb/AdWeb";
import AdChatbot from "./pages/Admin/Ads/AdEdit/AdChatbot/AdChatbot";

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
                path: 'ads/apply', // 광고 신청 페이지 Route
                element: <AdApply/>
            },
            {
                path: 'faq', // FAQ 페이지 Route
                element: <FAQ/>
            },
            {
                path: 'contact', // 문의하기 페이지 Route
                element: <Contact/>
            },
            {
                path: 'admin', // 관리자 페이지 Route
                element: <Admin/>
            },
            {
                path: 'admin/notice', // 관리자 - Notice 게시 / 수정 페이지 Route
                element: <Notice/>
            },
            {
                path: 'admin/ads', // 관리자 - 광고 요청 목록 페이지
                element: <Ads/>
            },
            {
                path: 'admin/ads/confirm/:id', // 관리자 - 광고 승인 페이지 (id로 동적 라우팅)
                element: <AdConfirm/>
            },
            {
                path: 'admin/web/', // 관리자 - Web 광고 게시 / 수정 페이지 
                element: <AdWeb/>
            },
            {
                path: 'admin/chatbot', // 관리자 - Chatbot 광고 게시 / 수정 페이지 
                element: <AdChatbot/>
            }
            
        ]
    }
]);