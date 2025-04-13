// 관리자 광고 승인 페이지
// route : /admin/ads/confirm/:id

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  TitleContainer,
  AdInfoContainer,
  ButtonContainer,
  ApproveButton,
  RejectButton,
  InfoItemContainer,
  InfoLabel,
  InfoValue,
  RedirectButton,
  ImagePreviewContainer,
  PreviewLabel,
  PreviewImage,
} from "./AdConfirm.styled";
import { ShortcutTitle } from "../../../../components/Shortcut/Shortcut.styled";
import { AdRequestContext } from "../AdList/AdList";
// import axios from 'axios';

interface AdRequest {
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

interface InfoItemProps {
  label: string;
  value: string | number;
  isLink?: boolean;
}

const InfoItem: React.FC<InfoItemProps> = ({ label, value, isLink }) => {
  return (
    <InfoItemContainer>
      <InfoLabel>{label}</InfoLabel>
      <InfoValue>
        {isLink ? (
          <>
            <RedirectButton
              onClick={() => window.open(value as string, "_blank")}
            >
              이동해보기
            </RedirectButton>{" "}
            {value}
          </>
        ) : (
          value
        )}
      </InfoValue>
    </InfoItemContainer>
  );
};

const AdConfirm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [adRequest, setAdRequest] = useState<AdRequest | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const adId = parseInt(id || "0", 10);

    // API 연동 시 사용할 코드
    /* const fetchAdRequest = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await axios.get<AdRequest>(`/api/ad-requests/${adId}`);
        setAdRequest(response.data);
      } catch (error) {
        console.error('광고 요청 조회 실패:', error);
        setError('광고 요청을 불러오는데 실패했습니다.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAdRequest(); */

    // 임시 데이터 사용
    const foundAd = AdRequestContext.adRequests.find((ad) => ad.id === adId);
    setAdRequest(foundAd || null);
  }, [id]);

  const handleApprove = async () => {
    if (!adRequest) return;

    // API 연동 시 사용할 코드
    /* try {
      await axios.post(`/api/ad-requests/${adRequest.id}/approve`);
      alert("광고가 승인되었습니다.");
      navigate("/admin/ads");
    } catch (error) {
      console.error('광고 승인 실패:', error);
      alert('광고 승인에 실패했습니다.');
    } */

    // 임시 처리
    console.log("승인된 광고 번호:", adRequest.id);
    alert("광고가 승인되었습니다.");
    navigate("/admin/ads");
  };

  const handleReject = async () => {
    if (!adRequest) return;

    // API 연동 시 사용할 코드
    /* try {
      await axios.post(`/api/ad-requests/${adRequest.id}/reject`);
      alert("광고가 거절되었습니다.");
      navigate("/admin/ads");
    } catch (error) {
      console.error('광고 거절 실패:', error);
      alert('광고 거절에 실패했습니다.');
    } */

    // 임시 처리
    console.log("거절된 광고 번호:", adRequest.id);
    const updatedAdRequests = AdRequestContext.adRequests.filter(
      (ad) => ad.id !== adRequest.id
    );
    AdRequestContext.setAdRequests(updatedAdRequests);
    alert("광고가 거절되었습니다.");
    navigate("/admin/ads");
  };

  // API 연동 시 로딩 & 에러 처리
  /* if (isLoading) {
    return <div>로딩 중...</div>;
  }

  if (error) {
    return (
      <TitleContainer>
        <ShortcutTitle>광고 승인</ShortcutTitle>
        <div style={{ color: 'red', marginTop: '20px' }}>{error}</div>
      </TitleContainer>
    );
  } */

  // 데이터 로딩 처리 (임시)
  if (!adRequest) {
    return <div>Loading...</div>;
  }

  const getAdTypeLabel = (type: string) => {
    return type === "banner" ? "팝업 광고" : "챗봇 광고";
  };

  return (
    <TitleContainer>
      <ShortcutTitle>광고 승인</ShortcutTitle>
      <AdInfoContainer>
        <InfoItem label="유형" value={getAdTypeLabel(adRequest.ad_type)} />
        <InfoItem label="이름" value={adRequest.name} />
        <InfoItem label="전화번호" value={adRequest.phone} />
        <InfoItem label="이메일" value={adRequest.email} />
        <InfoItem label="요청기간" value={`${adRequest.duration} 개월`} />
        <InfoItem label="제목" value={adRequest.title} />
        <InfoItem
          label="연결 링크"
          value={adRequest.redirect_url}
          isLink={true}
        />
        <InfoItem label="전달사항" value={adRequest.content} />
        {adRequest.ad_type === "chatbot" && (
          <InfoItem label="광고 메시지" value={adRequest.ad_message} />
        )}
        <ImagePreviewContainer>
          <PreviewLabel>광고 이미지</PreviewLabel>
          {/* 임시 이미지 */}
          <PreviewImage
            src="https://cdn.sisain.co.kr/news/photo/202207/48124_87125_4950.jpg"
            alt="광고 이미지"
          />
          {/* <PreviewImage src={adRequest.image_url} alt="광고 이미지" />  API 연동 후 주석 해제 */}
        </ImagePreviewContainer>
      </AdInfoContainer>
      <ButtonContainer>
        <ApproveButton onClick={handleApprove}>승인</ApproveButton>
        <RejectButton onClick={handleReject}>거절</RejectButton>
      </ButtonContainer>
    </TitleContainer>
  );
};

export default AdConfirm;
