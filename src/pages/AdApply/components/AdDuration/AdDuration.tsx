import { useState, useEffect } from "react";
import { Title } from "../ImageInputForm/ImageInputForm.styled";
import {
  AdDrationWrapper,
  AdDurationWrapper,
  CheckDuration,
} from "./AdDuration.styled";

// 광고 개제 기간 props
interface AdDurationProps {
  setDuration: (duration: number) => void;
  duration: number;
}

const AdDuration = ({ setDuration, duration }: AdDurationProps) => {
  // 체크박스 state
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);

  useEffect(() => {
    setSelectedDuration(duration); // props 변경 시 반영
  }, [duration]);
  // 체크박스 클릭시 호출
  const handleDurationChange = (duration: number) => {
    setSelectedDuration(duration); // 선택된 광고 개월 수 state에 저장
    setDuration(duration); // 부모로 전달
  };

  return (
    <AdDrationWrapper>
      <Title>광고 개제 기간 (1개월=30일 기준, 월 26000원)</Title>
      <AdDurationWrapper>
        <label>
          1개월
          <CheckDuration
            type="checkbox"
            checked={selectedDuration === 1} // checked 부여해 하나만 선택될 수 있도록 설정
            onChange={() => handleDurationChange(1)}
          ></CheckDuration>
        </label>
        <label>
          2개월
          <CheckDuration
            type="checkbox"
            checked={selectedDuration === 2}
            onChange={() => handleDurationChange(2)}
          ></CheckDuration>
        </label>
        <label>
          3개월
          <CheckDuration
            type="checkbox"
            checked={selectedDuration === 3}
            onChange={() => handleDurationChange(3)}
          ></CheckDuration>
        </label>
      </AdDurationWrapper>
    </AdDrationWrapper>
  );
};

export default AdDuration;
