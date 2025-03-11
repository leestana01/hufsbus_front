import React, { useState } from "react";
import { InputArea } from "./InputForm.styled";

// props 설정하여 재사용
interface InputProps {
  title: string; // 제목
  onChange: (value: string) => void; // AdApply.tsx (부모) 로 입력값 전달
  placeholder?: string; // placeholder prop (옵션으로 하기 위해 ? 사용)
}

const InputForm: React.FC<InputProps> = ({ title, onChange, placeholder }) => {
  const [inputValue, setInputValue] = useState(""); // 입력값 state : 빈 문자열로 초기화

  // 입력값 변화 관리 함수
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    onChange(value);
  };

  return (
    <div>
      <p style={{ fontSize: "16px", color: "#555555" }}>{title}</p>
      <InputArea
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder}
      />
    </div>
  );
};

export default InputForm;
