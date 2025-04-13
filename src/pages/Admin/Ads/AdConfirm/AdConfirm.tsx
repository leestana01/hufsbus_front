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
  Modal,
  ModalContent,
  ModalHeader,
  CloseButton,
  ModalButtons,
  Button,
} from "./AdConfirm.styled";
import { ShortcutTitle } from "../../../../components/Shortcut/Shortcut.styled";
import { AdRequestContext } from "../AdList/AdList";
import AdminHome from "../../components/AdminHome";
import { HomeButtonContainer } from "../../components/AdminHome.styled";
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
  // const [isLoading, setIsLoading] = useState(false);
  // const [error, setError] = useState<string | null>(null);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [completionMessage, setCompletionMessage] = useState("");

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

    setShowApproveModal(false);
    // API 연동 시 사용할 코드
    /* try {
      await axios.post(`/api/ad-requests/${adRequest.id}/approve`);
      setCompletionMessage("광고가 승인되었습니다.");
      setShowCompletionModal(true);
    } catch (error) {
      console.error('광고 승인 실패:', error);
      alert('광고 승인에 실패했습니다.');
    } */

    // 임시 처리
    console.log("승인된 광고 번호:", adRequest.id);
    setCompletionMessage("광고가 승인되었습니다.");
    setShowCompletionModal(true);
    setTimeout(() => {
      navigate("/admin/ads");
    }, 1500);
  };

  const handleReject = async () => {
    if (!adRequest) return;

    setShowRejectModal(false);
    // API 연동 시 사용할 코드
    /* try {
      await axios.post(`/api/ad-requests/${adRequest.id}/reject`);
      setCompletionMessage("광고가 거절되었습니다.");
      setShowCompletionModal(true);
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
    setCompletionMessage("광고가 거절되었습니다.");
    setShowCompletionModal(true);
    setTimeout(() => {
      navigate("/admin/ads");
    }, 1500);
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
      <HomeButtonContainer>
        <ShortcutTitle>광고 승인</ShortcutTitle>
        <AdminHome />
      </HomeButtonContainer>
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
        <ApproveButton onClick={() => setShowApproveModal(true)}>
          승인
        </ApproveButton>
        <RejectButton onClick={() => setShowRejectModal(true)}>
          거절
        </RejectButton>
      </ButtonContainer>

      {showApproveModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h3>광고 승인</h3>
              <CloseButton onClick={() => setShowApproveModal(false)}>
                &times;
              </CloseButton>
            </ModalHeader>
            <p>광고를 승인하시겠습니까?</p>
            <ModalButtons>
              <Button onClick={() => setShowApproveModal(false)}>아니오</Button>
              <Button variant="primary" onClick={handleApprove}>
                예
              </Button>
            </ModalButtons>
          </ModalContent>
        </Modal>
      )}

      {showRejectModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h3>광고 거절</h3>
              <CloseButton onClick={() => setShowRejectModal(false)}>
                &times;
              </CloseButton>
            </ModalHeader>
            <p>광고를 거절하시겠습니까?</p>
            <ModalButtons>
              <Button onClick={() => setShowRejectModal(false)}>아니오</Button>
              <Button variant="primary" onClick={handleReject}>
                예
              </Button>
            </ModalButtons>
          </ModalContent>
        </Modal>
      )}

      {showCompletionModal && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <h3>완료</h3>
              <CloseButton onClick={() => setShowCompletionModal(false)}>
                &times;
              </CloseButton>
            </ModalHeader>
            <p>{completionMessage}</p>
            <ModalButtons>
              <Button
                variant="primary"
                onClick={() => setShowCompletionModal(false)}
              >
                확인
              </Button>
            </ModalButtons>
          </ModalContent>
        </Modal>
      )}
    </TitleContainer>
  );
};

export default AdConfirm;
