// 관리자 광고 요청 목록 페이지
// route : /admin/ads

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TitleContainer, AdListContainer, AdItem } from "./AdList.styled";
import { ShortcutTitle } from "../../../../components/Shortcut/Shortcut.styled";
import { HomeButtonContainer } from "../../components/AdminHome.styled";
import AdminHome from "../../components/AdminHome";
// import axios from 'axios';

// API 연동 시 사용할 타입
interface AdRequestType {
  id: number;
  title: string;
  name: string;
  phone: string;
  email: string;
  redirect_url: string;
  content: string;
  duration: number;
  ad_type: string;
  ad_message: string;
  image_url: string;
}

// 임시 데이터
const mockData: AdRequestType[] = [
  {
    id: 1,
    title: "메인 페이지 배너 광고 예시",
    name: "홍길동",
    phone: "01012345678",
    email: "hong@example.com",
    redirect_url: "https://www.naver.com",
    content: "광고 내용입니다",
    duration: 3,
    ad_type: "banner",
    ad_message: "",
    image_url: "url",
  },
  {
    id: 2,
    title: "챗봇 광고 예시",
    name: "김철수",
    phone: "01087654321",
    email: "kim@example.com",
    redirect_url: "https://www.google.com",
    content: "광고 내용입니다",
    duration: 1,
    ad_type: "chatbot",
    ad_message: "챗봇 광고 메시지입니다",
    image_url: "url",
  },
];

// 광고 요청 목록 관리
export const AdRequestContext = {
  adRequests: mockData,
  setAdRequests: (newAdRequests: AdRequestType[]) => {
    AdRequestContext.adRequests = newAdRequests;
  },
};

const AdList = () => {
  const navigate = useNavigate();
  const [adRequests, setAdRequests] = useState<AdRequestType[]>(mockData);
  // const [isLoading, setIsLoading] = useState(false);
  // const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // API 연동 시 사용할 코드 - 우선 fetch 로 써둠 (axios 사용할거임)
    /* const fetchAdRequests = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await axios.get<AdRequestType[]>("url");
        setAdRequests(response.data);
      } catch (error) {
        console.error('광고 요청 목록 조회 실패:', error);
        setError('광고 요청 목록을 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdRequests(); */

    // 임시 데이터 사용
    setAdRequests(AdRequestContext.adRequests);
  }, []);

  const handleAdClick = (id: number) => {
    navigate(`/admin/ads/confirm/${id}`);
  };

  // API 연동 시 사용할 로딩 및 에러 처리
  /* if (isLoading) {
    return <div>로딩 중...</div>;
  }

  if (error) {
    return (
      <TitleContainer>
        <ShortcutTitle>광고 요청 목록</ShortcutTitle>
        <div style={{ color: 'red', marginTop: '20px' }}>{error}</div>
      </TitleContainer>
    );
  } */

  return (
    <TitleContainer>
      <HomeButtonContainer>
        <ShortcutTitle>광고 요청 목록</ShortcutTitle>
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

export default AdList;
