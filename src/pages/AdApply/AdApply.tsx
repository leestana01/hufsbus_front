// 광고 문의 보내기 페이지

import { useState } from "react";
import axios from "axios";
import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import { TopWrapper, MainWrapper, AccountInfo } from "./AdApply.styled";
import InputForm from "./conponents/InputForm/InputForm";
import ImageContentInputForm from "./conponents/ImageContentInputForm/ImageContentInputForm";
import AdDuration from "./conponents/AdDuration/AdDuration";
import SendButton from "../../components/SendButton/SendButton";

const AdApply = () => {
  // 입력값 state
  const [formData, setFormdata] = useState({
    title: "",
    name: "",
    phone: "",
    email: "",
    redirect_url: "",
    file_extention: "",
    content: "",
    duration: 0, // duration만 number (1, 2, 3)
  });

  // 입력값 (파일명 제외) 업데이트 함수
  const handleInputChange = (field: string, value: string) => {
    setFormdata((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  // 파일명 상태 업데이트 함수
  const handleFileExtensionChange = (file: string) => {
    setFormdata((prevData) => ({ ...prevData, file_extention: file }));
  };

  // 광고 개제 기간 (duration) 업데이트 함수
  const handleDurationChange = (value: number) => {
    setFormdata((prevData) => ({
      ...prevData,
      duration: value,
    }));
  };

  // 전달사항 업데이트 함수
  const handlecontentChange = (content: string) => {
    setFormdata((prevData) => ({
      ...prevData,
      content: content,
    }));
  };

  // 입력 데이터 서버로 전송하는 함수
  const handleSubmit = async () => {
    const postData = {
      title: formData.title,
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      redirect_url: formData.redirect_url,
      file_extension: formData.file_extention,
      content: formData.content,
      duration: formData.duration,
    };
    try {
      await axios.post("url", postData);
      alert("광고 접수가 완료되었습니다.");
    } catch (error) {
      alert("광고 접수에 실패했습니다.");
      console.log("전송 실패 로그", error);
      console.log("입력된 데이터", postData);
    }
  };

  return (
    <div>
      <TopWrapper>
        <ShortcutTitle>광고 문의 보내기</ShortcutTitle>
        <p
          style={{
            fontSize: "18px",
            fontWeight: "bold",
            margin: "20px 0 5px 0",
          }}
        >
          안내사항
        </p>
        <p>* 이미지 심사 반려 시 게재할 수 없습니다.</p>
      </TopWrapper>
      <MainWrapper>
        <InputForm
          title="제목"
          placeholder="제목을 입력해주세요"
          onChange={(value) => handleInputChange("title", value)}
        />
        <InputForm
          title="이름"
          placeholder="홍길동"
          onChange={(value) => handleInputChange("name", value)}
        />
        <InputForm
          title="전화번호"
          placeholder="01012345678"
          onChange={(value) => handleInputChange("phone", value)}
        />
        <InputForm
          title="이메일"
          placeholder="address@email.com"
          onChange={(value) => handleInputChange("email", value)}
        />

        <InputForm
          title="이동할 링크 (리디렉션 링크)"
          onChange={(value) => handleInputChange("redirect_url", value)}
        />
        <ImageContentInputForm
          setFileExtention={handleFileExtensionChange}
          setContent={handlecontentChange}
        />
        <AccountInfo>
          요청 전 아래의 계좌로 해당 금액 입금 바랍니다.
          <br />
          3333-10-2361457(이수혁)
        </AccountInfo>
        <AdDuration setDuration={handleDurationChange} />
      </MainWrapper>

      <SendButton onClick={handleSubmit} />
    </div>
  );
};

export default AdApply;
