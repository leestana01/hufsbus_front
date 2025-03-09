import { useState } from "react";
import axios from "axios";
import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import { TitleContainer } from "../FAQ/FAQ.styled";
import { Wrapper, ContactContent, EmailInput } from "./Contact.styles";
import SendButton from "../../components/SendButton/SendButton";

const Contact = () => {
  const [content, setContent] = useState(""); // 문의 내용 state
  const [email, setEmail] = useState(""); // email 주소 state

  const handleSubmit = async () => {
    if (!content.trim()) {
      // 문의 내용 입력하지 않으면 alert 띄움
      alert("문의 내용을 입력해주세요");
      return;
    }
  };

  const handleSend = async () => {
    if (!handleSubmit()) return; // 내용 작성하지 않으면 전송 불가

    const info = { content, email }; // 문의 내용, 이메일 주소

    try {
      await axios.post("endpoint", info); // 추후 엔드포인트 작성
      alert("문의가 접수되었습니다."); // 전송 성공 시 alert
    } catch (error) {
      console.log("전송 실패 데이터", info); // 데이터 전송 실패 콘솔 확인용
      console.error("전송 오류 로그", error); // 에러 콘솔 출력
      alert("문의 전송에 실패했습니다."); // 전송 실패 시 alert
    }
  };

  return (
    <div>
      <TitleContainer>
        <ShortcutTitle>문의 및 버그 제보하기</ShortcutTitle>
      </TitleContainer>
      <Wrapper>
        <ContactContent
          placeholder="문의 내용을 입력해주세요"
          value={content}
          onChange={(e) => setContent(e.target.value)} // 내용 입력 저장
        ></ContactContent>
        <p>이메일(선택)</p>
        <EmailInput
          placeholder="address@naver.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)} // 이메일 입력 저장
        ></EmailInput>
        <div>
          <SendButton onClick={handleSend} />
        </div>
      </Wrapper>
    </div>
  );
};

export default Contact;
