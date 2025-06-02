// 관리자 광고 요청 목록 페이지 (웹 & 카카오 통합)
// route : /admin/ads/:type

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { TitleContainer, AdListContainer, AdItem } from "./AdList.styled";
import { ShortcutTitle } from "../../../../components/Shortcut/Shortcut.styled";
import { HomeButtonContainer } from "../../components/AdminHome.styled";
import AdminHome from "../../components/AdminHome";
import axiosInstance from "../../../../server/axiosInstance";

interface AdRequestType {
  id: string;
  title: string;
}

const AdList = () => {
  const navigate = useNavigate();
  const { type } = useParams<{ type: string }>(); // type: 'web' or 'kakao'
  const [adRequests, setAdRequests] = useState<AdRequestType[]>([]);
  const [isLoading, setIsLoading] = useState(true); // 로딩 state

  useEffect(() => {
    const fetchAdRequests = async () => {
      try {
        setIsLoading(true);
        const response = await axiosInstance.get(`/api/ads/${type}/submit`);
        if (response.data.success) {
          setAdRequests(response.data.data);
        } else {
          console.error("API 응답 오류:", response.data.message);
        }
      } catch (error) {
        console.error("광고 요청 목록 조회 실패:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (type === "web" || type === "kakao") {
      fetchAdRequests();
    } else {
      console.error("잘못된 광고 타입입니다:", type);
    }
  }, [type]);

  const handleAdClick = (id: string) => {
    navigate(`/admin-only/ads/${type}/confirm/${id}`);
  };

  const titleMap: Record<string, string> = {
    web: "웹 광고 요청 목록",
    kakao: "챗봇 광고 요청 목록",
  };

  const title = type && titleMap[type] ? titleMap[type] : "광고 요청 목록";

  return (
    <TitleContainer>
      <HomeButtonContainer>
        <ShortcutTitle>{title}</ShortcutTitle>
        <AdminHome />
      </HomeButtonContainer>
      <AdListContainer>
        {/* 광고 목록 로딩 시 "요청받은 광고가 없습니다" 잠깐 보이는 현상 방지를 위한 로직*/}
        {isLoading ? (
          <div style={{ textAlign: "center", padding: "20px" }}></div>
        ) : adRequests.length === 0 ? (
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

export default AdList;
