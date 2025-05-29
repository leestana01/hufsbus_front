// 관리자 웹 광고 요청 목록 페이지
// route : /admin/ads/web

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TitleContainer, AdListContainer, AdItem } from "./AdList.styled";
import { ShortcutTitle } from "../../../../components/Shortcut/Shortcut.styled";
import { HomeButtonContainer } from "../../components/AdminHome.styled";
import AdminHome from "../../components/AdminHome";
import axiosInstance from "../../../../server/axiosInstance";

interface AdRequestType {
  id: string;
  title: string;
}

const WebAdList = () => {
  const navigate = useNavigate();
  const [adRequests, setAdRequests] = useState<AdRequestType[]>([]);

  useEffect(() => {
    const fetchAdRequests = async () => {
      try {
        const response = await axiosInstance.get("/api/ads/web/submit");
        if (response.data.success) {
          setAdRequests(response.data.data);
        } else {
          console.error("API 응답 오류:", response.data.message);
        }
      } catch (error) {
        console.error("광고 요청 목록 조회 실패:", error);
      }
    };

    fetchAdRequests();
  }, []);

  const handleAdClick = (id: string) => {
    navigate(`/admin/ads/web/confirm/${id}`);
  };

  return (
    <TitleContainer>
      <HomeButtonContainer>
        <ShortcutTitle>웹 광고 요청 목록</ShortcutTitle>
        <AdminHome />
      </HomeButtonContainer>
      <AdListContainer>
        {adRequests.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            요청받은 광고가 없습니다.
          </div>
        ) : (
          adRequests.map((ad) => (
            <AdItem key={ad.id} onClick={() => handleAdClick(ad.id)}>
              {ad.title}
            </AdItem>
          ))
        )}
      </AdListContainer>
    </TitleContainer>
  );
};

export default WebAdList;
