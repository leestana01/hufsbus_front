import { useState } from "react";
import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import { TopWrapper, MainWrapper, AccountInfo } from "./AdApply.styled";
import InputForm from "./components/InputForm/InputForm";
import ImageInputForm from "./components/ImageInputForm/ImageInputForm";
import ContentInputForm from "./components/ContentInputForm/ContentInputForm";
import AdDuration from "./components/AdDuration/AdDuration";
import SendButton from "../../components/SendButton/SendButton";
import AdType from "./components/AdType/AdType";
import {
  getPresignedUrl,
  submitAd,
  uploadImageByPresignedUrl,
} from "../../server/apply";
import { AdForm } from "../../types/AdApplyForm";

const AdApply = () => {
  const [imageFile, setImageFile] = useState<File | null>(null); // 이미지 파일 state
  const [resetContentInput, setResetContentInput] = useState(false); // 참고사항 인풋 state
  const [form, setForm] = useState<AdForm>({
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

  const updateForm = <K extends keyof AdForm>(field: K, value: AdForm[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!imageFile) {
      return alert("이미지를 업로드해주세요.");
    }

    const checks: [keyof AdForm, string][] = [
      ["type", "광고 유형을 선택해주세요."],
      ["title", "제목을 입력해주세요."],
      ["applicantName", "이름을 입력해주세요."],
      ["applicantPhone", "전화번호를 입력해주세요."],
      ["email", "이메일을 입력해주세요."],
      ["redirectUrl", "이동할 링크를 입력해주세요."],
      ["imageUrl", "이미지를 업로드해주세요."],
      ["contentForManager", "검토 사항을 입력해주세요."],
      ["duration", "광고 게재 기간을 선택해주세요."],
    ];
    for (const [key, msg] of checks) {
      const val = form[key];
      if (!val || (typeof val === "string" && !val.trim())) {
        return alert(msg);
      }
    }
    if (form.type === "kakao" && !form.content.trim()) {
      return alert("광고 메시지를 입력해주세요.");
    }

    const extension = imageFile.name.split(".").pop() || "";
    const byteSize = imageFile.size;
    const { presignedUrl, imageUrl: uploadedUrl } = await getPresignedUrl(
      form.type,
      extension,
      byteSize
    );
    uploadImageByPresignedUrl(presignedUrl, imageFile);
    updateForm("imageUrl", uploadedUrl);

    // 페이로드 구성
    const payload: any = {
      title: form.title,
      contentForManager: form.contentForManager,
      imageUrl: uploadedUrl,
      confirmed: false,
      redirectUrl: form.redirectUrl,
      duration: form.duration,
      applicantName: form.applicantName,
      applicantPhone: form.applicantPhone.replace(/-/g, ""),
      applicantEmail: form.email,
    };
    if (form.type === "kakao") payload.content = form.content;

    try {
      await submitAd(form.type, payload);
      alert("광고 접수가 완료되었습니다.");

      // 광고 접수 완료 시 입력 폼 초기화
      setForm({
        type: "",
        title: "",
        applicantName: "",
        applicantPhone: "",
        email: "",
        redirectUrl: "",
        imageUrl: "",
        contentForManager: "",
        duration: 0,
        content: "",
      });

      setImageFile(null);
      setResetContentInput(true); // 초기화 신호 전달

      // 100ms 정도 후 false로 다시 바꿔서 다음 입력에 반응하도록 함 
  setTimeout(() => setResetContentInput(false), 100);
    } catch (err) {
      console.error("Error:", err);
      alert("광고 접수에 실패했습니다.");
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
                .replace(/(\d{3})(\d{4})(\d{4})/, "$1-$2-$3")
            )
          }
        />
        <InputForm
          title="이메일"
          placeholder="address@email.com"
          value={form.email}
          onChange={(val) => updateForm("email", val)}
        />
        <InputForm
          title="이동할 링크 (리디렉션 링크)"
          placeholder="https://www.naver.com/"
          value={form.redirectUrl}
          onChange={(val) => updateForm("redirectUrl", val)}
        />

        <ImageInputForm
          setFile={(file: File) => {
            // 파일 객체 저장
            setImageFile(file);
            // 업로드 전 로컬 URL로 미리보기
            const urlStr = URL.createObjectURL(file);
            updateForm("imageUrl", urlStr);
          }}
          setFileExtention={() => {}}
          adType={form.type}
          resetForm={form.imageUrl === ""}
        />

        {form.type === "kakao" && (
          <ContentInputForm
            title="광고 메시지"
            setContent={(val) => updateForm("content", val)}
            reset={form.contentForManager === ""}
          />
        )}

        <ContentInputForm
          title="검토자가 참고할만한 사항"
          setContent={(val) => updateForm("contentForManager", val)}
          reset={resetContentInput} // 제출 시 초기화
        />

        <AccountInfo>
          요청 전 아래의 계좌로 해당 금액 입금 바랍니다. <br />
          3333-10-2361457(이수혁)
        </AccountInfo>

        <AdDuration
          setDuration={(val) => updateForm("duration", val)}
          duration={form.duration}
        />
      </MainWrapper>

      <SendButton onClick={handleSubmit} />
    </div>
  );
};

export default AdApply;
