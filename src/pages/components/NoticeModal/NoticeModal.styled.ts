import styled, { keyframes } from "styled-components";

// 팝업이 자연스럽게 뜨도록 fade-in 애니메이션
const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

// 모달 전체 오버레이 (화면 전체를 덮어 반투명 효과)
export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0; /* top, right, bottom, left를 모두 0으로 설정 */
  background: rgba(0, 0, 0, 0.5);

  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;

  animation: ${fadeIn} 0.3s ease forwards;
`;

// 모달을 감싸는 컨테이너 (실제 박스)
export const ModalContainer = styled.div`
  background: #fff;
  width: 90%;
  max-width: 400px; /* 모바일, 태블릿 고려 */
  max-height: 90vh; /* 너무 커지지 않도록 제한 */
  border-radius: 12px;
  overflow: hidden; /* 내용이 넘칠 경우 스크롤 */

  display: flex;
  flex-direction: column;
  animation: ${fadeIn} 0.3s ease forwards;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  position: relative;
`;

// 헤더 영역: 타이틀 + 닫기 버튼
export const ModalHeader = styled.div`
  background-color: #f5f5f5;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

// 타이틀 영역 (Notice 텍스트)
export const ModalTitle = styled.h2`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
`;

// 닫기 버튼
export const CloseButton = styled.button`
  background: transparent;
  border: none;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  padding: 8px;

  &:hover {
    opacity: 0.7;
  }
`;

// 캐러셀 전체 컨테이너
export const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  overflow: hidden;
`;

// 캐러셀
interface CarouselSlideProps {
  active: boolean;
}
export const CarouselSlide = styled.div<CarouselSlideProps>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: ${({ active }) => (active ? 1 : 0)};
  transition: opacity 0.5s ease;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const CarouselImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
  cursor: pointer;
`;

export const ArrowButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  background: rgba(255, 255, 255, 0.7);
  border: none;
  font-size: 24px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 50%;
  &:hover {
    background: rgba(255, 255, 255, 0.9);
  }
`;

export const IndicatorContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px;
`;

// 인디케이터(점)
interface IndicatorDotProps {
  active: boolean;
}
export const IndicatorDot = styled.div<IndicatorDotProps>`
  width: 10px;
  height: 10px;
  margin: 0 5px;
  border-radius: 50%;
  background-color: ${({ active }) => (active ? "#333" : "#ccc")};
  cursor: pointer;

  &:hover {
    background-color: #999;
  }
`;
