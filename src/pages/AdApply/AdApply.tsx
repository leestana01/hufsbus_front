// 광고 문의 보내기 페이지

import { useState } from "react";
import axios from "axios";
import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import { TopWrapper, MainWrapper, AccountInfo } from "./AdApply.styled";
import InputForm from "./components/InputForm/InputForm";
import ImageInputForm from "./components/ImageInputForm/ImageInputForm";
import ContentInputForm from "./components/ContentInputForm/ContentInputForm";
import AdDuration from "./components/AdDuration/AdDuration";
import SendButton from "../../components/SendButton/SendButton";
import AdType from "./components/AdType/AdType";

const AdApply = () => {
  // 입력값 state
  const [formData, setFormdata] = useState({
    title: "", // 제목
    name: "", // 이름
    phone: "", // 전화번호
    email: "", // 이메일
    redirect_url: "", // 이동할 링크 (리디렉션 링크)
    file_extention: "", // 이미지 파일 확장자
    content: "", // 전달사항
    duration: 0, // duration만 number (1, 2, 3)
    ad_type: "", // 광고 유형
    ad_message: "", // 챗봇 광고 메시지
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

  // 전달사항 업데이트 함수 - 전달사항, 챗봇 광고 메시지 구분
  const handlecontentChange = (content: string, isAdMessage: boolean = false) => {
    if (isAdMessage) {
      setFormdata((prevData) => ({
        ...prevData,
        ad_message: content,
      }));
    } else {
      setFormdata((prevData) => ({
        ...prevData,
        content: content,
      }));
    }
  };

  // 입력 데이터 서버로 전송하는 함수
  const handleSubmit = async () => {
    // 필수 입력사항 미입력시 alert
    if (!formData.ad_type) {
      alert("광고 유형을 선택해주세요.");
      return;
    }
    if (!formData.title) {
      alert("제목을 입력해주세요.");
      return;
    }
    if (!formData.name) {
      alert("이름을 입력해주세요.");
      return;
    }
    if (!formData.phone) {
      alert("전화번호를 입력해주세요.");
      return;
    }
    if (!formData.email) {
      alert("이메일을 입력해주세요.");
      return;
    }
    if (!formData.redirect_url) {
      alert("이동할 링크를 입력해주세요.");
      return;
    }
    if (!formData.file_extention) {
      alert("이미지를 업로드해주세요.");
      return;
    }
    if (!formData.content) {
      alert("전달사항을 입력해주세요.");
      return;
    }
    if (formData.duration === 0) {
      alert("광고 게재 기간을 선택해주세요.");
      return;
    }
    if (formData.ad_type === "chatbot" && !formData.ad_message) {
      alert("광고메시지를 입력해주세요.");
      return;
    }

    const postData = {
      title: formData.title,
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      redirect_url: formData.redirect_url,
      file_extension: formData.file_extention,
      content: formData.content,
      duration: formData.duration,
      ad_type: formData.ad_type,
      ad_message: formData.ad_type === "chatbot" ? formData.content : "",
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
        <AdType
          placeholder="광고 유형 선택"
          options={[
            { value: "banner", label: "메인 페이지 배너 광고" },
            { value: "chatbot", label: "챗봇 광고" },
          ]}
          selectedValue={formData.ad_type}
          onSelect={(value) => handleInputChange("ad_type", value)}
        />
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
        <ImageInputForm setFileExtention={handleFileExtensionChange} />

        {/* 챗봇 옵션 선택시에만 광고메시지 input 표시 */}
        {formData.ad_type === "chatbot" && (
          <ContentInputForm
            title="광고메시지"
            setContent={(value) => handlecontentChange(value, true)}
          />
        )}
        <ContentInputForm 
          title="전달사항" 
          setContent={(value) => handlecontentChange(value, false)} 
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
