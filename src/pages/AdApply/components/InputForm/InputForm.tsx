import React, { useState } from "react";
import { InputArea } from "./InputForm.styled";

// props 설정하여 재사용
interface InputProps {
  title: string; // 제목
  onChange: (value: string) => void; // AdApply.tsx (부모) 로 입력값 전달
  placeholder?: string; // placeholder prop (옵션으로 하기 위해 ? 사용)
  value?: string;
}

const InputForm: React.FC<InputProps> = ({
  title,
  onChange,
  placeholder,
  value,
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
  };

  return (
    <div>
      <p style={{ fontSize: "16px", color: "#555555" }}>{title}</p>
      <InputArea
        type="text"
        value={value || ""} // value가 undefined일 경우 빈 문자열
        onChange={handleInputChange}
        placeholder={placeholder}
      />
    </div>
  );
};

export default InputForm;
