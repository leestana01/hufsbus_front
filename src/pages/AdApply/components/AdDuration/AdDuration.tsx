import { useState, useEffect } from "react";
import { Title } from "../ImageInputForm/ImageInputForm.styled";
import {
  AdDurationWrapper,
  CheckDuration,
  CheckboxWrapper,
  DurationLabel,
  IconWrapper,
} from "./AdDuration.styled";
import CheckedIcon from "../../../../assets/check_box.svg?react";
import OutlineIcon from "../../../../assets/check_box_outline_blank.svg?react";

interface AdDurationProps {
  setDuration: (duration: number) => void;
  duration: number;
}

const AdDuration = ({ setDuration, duration }: AdDurationProps) => {
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);

  useEffect(() => {
    setSelectedDuration(duration);
  }, [duration]);

  const handleDurationChange = (duration: number) => {
    setSelectedDuration(duration);
    setDuration(duration);
  };

  return (
    <AdDurationWrapper>
      <Title>광고 개제 기간 (1개월=30일 기준, 월 26000원)</Title>
      <CheckboxWrapper>
        {[1, 2, 3].map((month) => (
          <DurationLabel key={month}>
            <CheckDuration
              type="checkbox"
              checked={selectedDuration === month}
              onChange={() => handleDurationChange(month)}
            />
            <span>{month}개월</span>
            <IconWrapper>
              {selectedDuration === month ? <CheckedIcon /> : <OutlineIcon />}
            </IconWrapper>
          </DurationLabel>
        ))}
      </CheckboxWrapper>
    </AdDurationWrapper>
  );
};

export default AdDuration;
