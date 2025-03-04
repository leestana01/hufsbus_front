import styled, { keyframes } from "styled-components";

interface AdImageProps {
  active: boolean;
}

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

export const AdBannerContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100px;
  background-color: white;
  cursor: pointer;
  overflow: hidden;
`;

export const AdImage = styled.img<AdImageProps>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: ${({ active }) => (active ? 1 : 0)};
  transition: opacity 0.5s ease-in-out;
  animation: ${fadeIn} 0.5s;
`;
