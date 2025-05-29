import { useState } from "react";
import axiosInstance from "../../server/axiosInstance";
// import axios from "axios";
import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import { TopWrapper, MainWrapper, AccountInfo } from "./AdApply.styled";
import InputForm from "./components/InputForm/InputForm";
import ImageInputForm from "./components/ImageInputForm/ImageInputForm";
import ContentInputForm from "./components/ContentInputForm/ContentInputForm";
import AdDuration from "./components/AdDuration/AdDuration";
import SendButton from "../../components/SendButton/SendButton";
import AdType from "./components/AdType/AdType";

const AdApply = () => {
  const [form, setForm] = useState({
    type: "", // 광고 타입 (kakao, web)
    title: "", // 광고 제목
    applicantName: "", // 신청자 이름
    applicantPhone: "", // 신청자 전화번호
    email: "", // 이메일
    redirectUrl: "", // 리다이렉트 url
    imageUrl: "https://example.com/kakao.jpg", // 임시 데이터
    contentForManager: "", // 검토자가 참고할만한 사항
    duration: 0, // 광고 게재 기간
    content: "", // 카카오 광고만 해당하는 값 - 광고 메시지
  });

  // input 폼 입력값 업데이트 함수
  const updateForm = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // 이미지 업로드 함수 (우선 주석처리)
  // const handleImageUpload = async (file: File, ext: string) => {
  //   try {
  //     const extension = ext || file.name.split(".").pop() || "png";
  //     const byteSize = file.size;
  //     const type = form.type;

  //     const { data } = await axiosInstance.post("api/s3/presigned-url/image", {
  //       type,
  //       extension,
  //       byteSize,
  //     });

  //     await axios.put(data.presignedUrl, file, {
  //       headers: { "Content-Type": file.type },
  //     });

  //     updateForm("imageUrl", data.imageUrl);
  //   } catch (error: any) {
  //     alert("이미지 업로드에 실패했습니다.");
  //   }
  // };

  // 제출버튼 눌렀을 때 작동하는 함수
  const handleSubmit = async () => {
    const {
      type,
      title,
      applicantName,
      applicantPhone,
      email,
      redirectUrl,
      imageUrl,
      contentForManager,
      duration,
      content,
    } = form;

    // 필수 입력값 검사
    if (!type) return alert("광고 유형을 선택해주세요.");
    if (!title) return alert("제목을 입력해주세요.");
    if (!applicantName) return alert("이름을 입력해주세요.");
    if (!applicantPhone) return alert("전화번호를 입력해주세요.");
    if (!email) return alert("이메일을 입력해주세요.");
    if (!redirectUrl) return alert("이동할 링크를 입력해주세요.");
    if (!imageUrl) return alert("이미지를 업로드해주세요.");
    if (!contentForManager) return alert("검토 사항을 입력해주세요.");
    if (!duration) return alert("광고 게재 기간을 선택해주세요.");

    // 엔드포인트에 따라 다른 값 전송하기 위함 (카카오 content 때문)
    const endpoint =
      type === "kakao" ? "/api/ads/kakao/submit" : "/api/ads/web/submit";

    const payload =
      type === "kakao"
        ? {
            title,
            content,
            contentForManager,
            imageUrl,
            confirmed: false,
            redirectUrl,
            duration,
            applicantName,
            applicantPhone: applicantPhone.replace(/-/g, ""),
            applicantEmail: email,
          }
        : {
            title,
            contentForManager,
            imageUrl,
            confirmed: false,
            redirectUrl,
            duration,
            applicantName,
            applicantPhone: applicantPhone.replace(/-/g, ""),
            applicantEmail: email,
          };

    try {
      await axiosInstance.post(endpoint, payload);
      alert("광고 접수가 완료되었습니다.");
    } catch (err) {
      alert("광고 접수에 실패했습니다.");
      console.error("Error:", err);
      console.log("Payload:", payload);
    }
  };

  return (
    <div>
      <TopWrapper>
        <ShortcutTitle>광고 문의 보내기</ShortcutTitle>
        <p
          style={{ fontSize: "18px", fontWeight: "bold", margin: "20px 0 5px" }}
        >
          안내사항
        </p>
        <p>* 이미지 심사 반려 시 게재할 수 없습니다.</p>

        <AdType
          placeholder="광고 유형 선택"
          options={[
            { value: "web", label: "웹 페이지 배너 광고" },
            { value: "kakao", label: "챗봇 광고" },
          ]}
          selectedValue={form.type}
          onSelect={(val) => updateForm("type", val)}
        />
      </TopWrapper>

      <MainWrapper>
        <InputForm
          title="제목"
          placeholder="제목을 입력해주세요"
          value={form.title}
          onChange={(val) => updateForm("title", val)}
        />
        <InputForm
          title="이름"
          placeholder="홍길동"
          value={form.applicantName}
          onChange={(val) => updateForm("applicantName", val)}
        />
        <InputForm
          title="전화번호"
          placeholder="010-1234-5678"
          value={form.applicantPhone}
          onChange={(val) =>
            updateForm(
              "applicantPhone",
              val
                .replace(/[^0-9]/g, "")
                .replace(/(\d{3})(\d{3,4})(\d{4})/, "$1-$2-$3") // 자동으로 - 생기게 하는 기능 : 약간 이상해서 손봐야할듯
            )
          }
        />
        <InputForm
          title="이메일"
          placeholder="address@email.com"
          onChange={(val) => updateForm("email", val)}
          value={form.email}
        />
        <InputForm
          title="이동할 링크 (리디렉션 링크)"
          placeholder="https://www.naver.com/"
          onChange={(val) => updateForm("redirectUrl", val)}
          value={form.redirectUrl}
        />

        {/* 이미지 업로드 버튼 임시로 전송 안되게 해둠 */}
        <ImageInputForm
          setFile={() => {
            alert("현재 이미지 업로드 기능은 비활성화되어 있습니다.");
          }}
          setFileExtention={() => {}}
          adType={form.type}
        />

        {form.type === "kakao" && (
          <ContentInputForm
            title="광고 메시지"
            setContent={(val) => updateForm("content", val)}
          />
        )}

        <ContentInputForm
          title="검토자가 참고할만한 사항"
          setContent={(val) => updateForm("contentForManager", val)}
        />

        <AccountInfo>
          요청 전 아래의 계좌로 해당 금액 입금 바랍니다. <br />
          3333-10-2361457(이수혁)
        </AccountInfo>

        <AdDuration setDuration={(val) => updateForm("duration", val)} />
      </MainWrapper>

      <SendButton onClick={handleSubmit} />
    </div>
  );
};

export default AdApply;
