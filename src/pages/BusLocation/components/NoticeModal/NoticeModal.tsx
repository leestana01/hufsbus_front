import React, { useState, useEffect } from "react";
import {
  ModalOverlay,
  ModalContainer,
  ModalHeader,
  ModalTitle,
  CloseButton,
  CarouselContainer,
  CarouselSlide,
  CarouselImage,
  ArrowButton,
  IndicatorContainer,
  IndicatorDot
} from "./NoticeModal.styled";

interface NoticeModalProps {
  onClose: () => void;
}

const NoticeModal: React.FC<NoticeModalProps> = ({ onClose }) => {
  const images = [
    {
      src: "/adimage/notice9.png",
      link: ""
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);

    return () => {
      clearInterval(intervalId);
    };
  }, [images.length]);

  // 좌우 화살표 버튼 클릭 시
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // 인디케이터(점) 클릭하면 그 이미지로 이동하게 함
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const handleImageClick = () => {
    if (images[currentIndex].link === ""){
        return;
    }
    window.open(images[currentIndex].link, "_blank");
  };

  return (
    <ModalOverlay>
      <ModalContainer>
        {/* 헤더 영역: 타이틀과 닫기 버튼 */}
        <ModalHeader>
          <ModalTitle>Notice</ModalTitle>
          <CloseButton onClick={onClose}>×</CloseButton>
        </ModalHeader>

        {/* 캐러셀 영역 */}
        <CarouselContainer>
          <ArrowButton onClick={handlePrev} style={{ left: "8px" }}>
            &lt;
          </ArrowButton>

          {/* 현재 슬라이드 표시 */}
          {images.map((img, index) => (
            <CarouselSlide
              key={img.src}
              active={index === currentIndex}
            >
              <CarouselImage
                src={img.src}
                alt="공지사항 및 광고"
                onClick={handleImageClick}
              />
            </CarouselSlide>
          ))}

          <ArrowButton onClick={handleNext} style={{ right: "8px" }}>
            &gt;
          </ArrowButton>
        </CarouselContainer>

        {/* 하단 인디케이터 (점) */}
        <IndicatorContainer>
          {images.map((_, index) => (
            <IndicatorDot
              key={index}
              active={index === currentIndex}
              onClick={() => goToSlide(index)}
            />
          ))}
        </IndicatorContainer>
      </ModalContainer>
    </ModalOverlay>
  );
};

export default NoticeModal;
