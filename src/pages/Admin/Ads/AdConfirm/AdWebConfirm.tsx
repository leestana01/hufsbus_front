// 관리자 웹 광고 승인 페이지
// route : admin/ads/web/confirm/:id

import axiosInstance from "../../../../server/axiosInstance";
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
// import { AdRequestContext } from "../AdList/KakaoAdList";
import AdminHome from "../../components/AdminHome";
import { HomeButtonContainer } from "../../components/AdminHome.styled";
// import axios from 'axios';

interface AdRequest {
  id: number;
  title: string;
  imageUrl: string;
  redirect_url: string;
  contentForManager: string;
  redirectUrl: string;
  duration: number;
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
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

const AdWebConfirm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [adRequest, setAdRequest] = useState<AdRequest | null>(null);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [completionMessage, setCompletionMessage] = useState("");
  const [isClosing, setIsClosing] = useState(false); // 모달 닫기 제어

  const closeModal = (
    setModalState: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      setModalState(false);
    }, 300);
  };

  useEffect(() => {
    const fetchAdWebDetail = async () => {
      try {
        const response = await axiosInstance.get(`/api/ads/web/submit/${id}`);
        if (response.data.success) {
          setAdRequest(response.data.data);
        } else {
          console.error("API 응답 실패:", response.data.message);
        }
      } catch (err) {
        console.error("광고 상세 조회 실패:", err);
      }
    };

    fetchAdWebDetail();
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

    try {
      await axiosInstance.post(`/api/ads/web/submit/${adRequest.id}/reject`);

      setCompletionMessage("광고가 거절되었습니다.");
      setShowCompletionModal(true);

      setTimeout(() => {
        setShowCompletionModal(true);
      }, 50);

      // 자동으로 이동하는 기능 - 원하면 주석 해제 (완료 메시지 잠시 보여준 뒤 목록 페이지로 이동)
      // setTimeout(() => {
      //   navigate("/admin/ads/web"); // WebAdList로 라우팅
      // }, 3000);
    } catch (error) {
      console.error("광고 거절 실패:", error);
      alert("광고 거절에 실패했습니다.");
    }
  };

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
        <InfoItem
          label="유형"
          value={getAdTypeLabel(adRequest.contentForManager)}
        />
        <InfoItem label="이름" value={adRequest.applicantName} />
        <InfoItem label="전화번호" value={adRequest.applicantPhone} />
        <InfoItem label="이메일" value={adRequest.applicantEmail} />
        <InfoItem label="요청기간" value={`${adRequest.duration} 개월`} />
        <InfoItem label="제목" value={adRequest.title} />
        <InfoItem
          label="연결 링크"
          value={adRequest.redirectUrl}
          isLink={true}
        />
        <InfoItem label="전달사항" value={adRequest.contentForManager} />

        <ImagePreviewContainer>
          <PreviewLabel>광고 이미지</PreviewLabel>

          <PreviewImage src={adRequest.imageUrl} alt="광고 이미지" />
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
        <Modal isClosing={isClosing}>
          <ModalContent isClosing={isClosing}>
            <ModalHeader>
              <h3>광고 거절</h3>
              <CloseButton onClick={() => closeModal(setShowRejectModal)}>
                &times;
              </CloseButton>
            </ModalHeader>
            <p>광고를 거절하시겠습니까?</p>
            <ModalButtons>
              <Button onClick={() => closeModal(setShowRejectModal)}>
                아니오
              </Button>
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
                onClick={() => {
                  setShowCompletionModal(false);
                  navigate("/admin/ads/web"); // 확인버튼 누르면 목록으로 이동
                }}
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

export default AdWebConfirm;
