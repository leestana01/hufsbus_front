// 광고 승인 페이지 스타일

import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;

// 광고 승인 페이지 전체 컨테이너
export const TitleContainer = styled.div`
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
`;

export const AdInfoContainer = styled.div`
  margin-top: 10px;
  padding: 10px 5px 0px 5px;
`;

export const InfoItemContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #eee;
  padding: 15px 0;
`;

// 광고 정보 라벨 (유형, 이름, 전화번호 ... )
export const InfoLabel = styled.div`
  width: 95px;
  color: #555555;
  font-size: 16px;
`;

// 광고 정보 값
export const InfoValue = styled.div`
  flex: 1;
  font-size: 14px;
  word-break: break-word;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
`;

// 이미지 미리보기 컨테이너
export const ImagePreviewContainer = styled.div`
  margin-top: 20px;
`;

export const PreviewLabel = styled.div`
  color: #555555;
  font-size: 16px;
  margin-bottom: 10px;
`;

export const PreviewImage = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  border: 1px solid #eee;
`;

// "이동해보기" 버튼
export const RedirectButton = styled.button`
  background-color: #fff;
  border: 1px solid #3498db;
  color: #3498db;
  padding: 5px 10px;
  margin-right: 5px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: #f8f8f8;
  }
`;

// 승인버튼, 거절버튼 컨테이너
export const ButtonContainer = styled.div`
  margin-top: 20px;
  display: flex;
  gap: 10px;
  justify-content: center;
  padding: 0px 5px;
`;

// 승인버튼
export const ApproveButton = styled.button`
  padding: 8px 0;
  flex: 1;
  max-width: none;
  background: white;
  color: #3498db;
  border: 1px solid #3498db;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: rgb(191, 222, 255);
    color: #555555;
  }
`;

// 거절버튼
export const RejectButton = styled.button`
  padding: 8px 0;
  flex: 1;
  max-width: none;
  background: white;
  color: #fd7070;
  border: 1px solid #fd7070;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: #fff0f0;
  }
`;

// 모달 스타일
export const Modal = styled.div<{ isClosing?: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;

  animation: ${(props) => (props.isClosing ? fadeOut : fadeIn)} 0.3s ease
    forwards;
`;

export const ModalContent = styled.div<{ isClosing?: boolean }>`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 400px;

  animation: ${(props) => (props.isClosing ? fadeOut : fadeIn)} 0.3s ease
    forwards;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
`;

export const ModalButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
`;

export const Button = styled.button<{ variant?: "primary" | "secondary" }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: ${(props) =>
    props.variant === "primary" ? "#007bff" : "#6c757d"};
  color: white;

  &:hover {
    background: ${(props) =>
      props.variant === "primary" ? "#0056b3" : "#5a6268"};
  }
`;
