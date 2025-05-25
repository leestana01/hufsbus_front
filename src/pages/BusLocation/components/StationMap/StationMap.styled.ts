import styled, { css, keyframes } from "styled-components";

const ACCENT = "#3498db";
const INACTIVE = "#e0e0e0";

const pulse = keyframes`
  0%   { box-shadow: 0 0 0 0 rgba(52,152,219,0.7); }
  70%  { box-shadow: 0 0 0 10px rgba(52,152,219,0); }
  100% { box-shadow: 0 0 0 0 rgba(52,152,219,0); }
`;

/** 전체 컨테이너 */
export const StationMapContainer = styled.div`
  /* background: #fff;
  border-radius: 16px;
  padding: 48px 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08); */
  position: relative;
`;

/** 우측 상단 남은 시간 배지 */
export const TimerBadge = styled.div`
  position: absolute;
  top: 0;
  right: 16px;
  background: rgba(52, 152, 219, 0.1);
  color: ${ACCENT};
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
`;

/** 제목 */
export const StationTitle = styled.h3`
  margin: 0;
  text-align: center;
  font-size: 20px;
  font-weight: 600;
  color: #333;
`;

/** 트랙: 높이 고정, 슬롯 균등 분배 */
export const StationTrack = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  margin-top: 32px;
  padding: 0 16px;
`;

/** 트랙 위의 선 (z-1) */
export const StationConnector = styled.div`
  position: absolute;
  top: 40%;
  left: 16px;
  right: 16px;
  height: 4px;
  background: ${INACTIVE};
  transform: translateY(-50%);
  z-index: 1;
`;

/** 슬롯 하나 (dot/arrow 위치 기준) */
export const TrackItem = styled.div`
  flex: 1;
  position: relative;
`;

/** 도트+화살표 컨테이너 (z-2) */
export const DotContainer = styled.div<{ isActive: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: visible;
  z-index: 2;
  transform: translateX(-50%)
    translateY(${({ isActive }) => (isActive ? "-110%" : "-50%")});
`;

/** 도트 (z-3) */
export const StationDot = styled.div<{ isActive: boolean }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${({ isActive }) => (isActive ? ACCENT : "#fff")};
  border: 3px solid ${({ isActive }) => (isActive ? ACCENT : INACTIVE)};
  z-index: 3;
  ${({ isActive }) =>
    isActive &&
    css`
      animation: ${pulse} 1.8s ease-out infinite;
    `}
`;

/** 화살표 (z-3) */
export const StationArrow = styled.div<{ isActive: boolean }>`
  width: 0;
  height: 0;
  margin-top: 4px;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 6px solid ${ACCENT};
  opacity: ${({ isActive }) => (isActive ? 1 : 0)};
  z-index: 3;
`;

/** 레이블 행: 트랙 아래, 슬롯 균등 분배 */
export const LabelRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 16px;
  /* margin-top: 8px; */
`;

/** 각 레이블 */
export const LabelItem = styled.span<{ isActive: boolean }>`
  flex: 1;
  text-align: center;
  font-size: 14px;
  white-space: pre-wrap;
  word-break: keep-all;
  overflow-wrap: break-word;
  color: ${({ isActive }) => (isActive ? ACCENT : "#666")};
  font-weight: ${({ isActive }) => (isActive ? 500 : 400)};
`;

/** 배지 행 */
export const BadgeRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0 16px;
  margin-top: 8px;
`;

/** 배지 칸 */
export const BadgeWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
`;

/** 배지 그룹 (세로 배치) */
export const BadgeGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

/** 개별 배지 */
export const BusBadge = styled.span`
  padding: 4px 10px;
  font-size: 12px;
  background: ${ACCENT};
  color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
`;

/** 버스 없음 텍스트 */
export const BusNotExistText = styled.p`
  margin-top: 32px;
  text-align: center;
  color: #999;
  font-size: 14px;
`;