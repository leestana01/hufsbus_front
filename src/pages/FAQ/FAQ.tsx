// FAQ 메인 페이지

import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import ContactDiv from "../FAQ/components/ContactDiv/ContactDiv"
import { TitleContainer } from "./FAQ.styled";
import FAQItem from "./components/FAQItem/FAQItem";

const FAQ: React.FC = () => {

  // 더미데이터
  const faqData = [
    {
      question: "질문 1",
      answer: "안녕하세요, HUFS 버스 알림이 담당자입니다. 답변드립니다.",
    },
    {
      question: "질문 2",
      answer:
        "긴 글 테스트. 이 밤 그날의 반딧불을 당신의 창 가까이 보낼게요 사랑한다는 말이에요 나 우리의 첫 입맞춤을 떠올려 그럼 언제든 눈을 감고 가장 먼 곳으로 가요 난 파도가 머물던 모래 위에 적힌 글씨처럼 그대가 멀리 사라져 버릴 것 같아 늘 그리워, 그리워 여기 내 마음속에 모든 말을 다 꺼내어 줄 순 없지만 사랑한다는 말이에요",
    },
    { question: "질문 3", answer: "답변3" },
    { question: "질문 4", answer: "답변4" },
    { question: "질문 5", answer: "답변5" },
    { question: "[광고] 광고 문의는 어떻게 하나요?", answer: "답변5" },
  ];
  return (
    <div>
      <TitleContainer>
        <ShortcutTitle>FAQ</ShortcutTitle>
        <p>자주 묻는 질문을 모았습니다!</p>
      </TitleContainer>
      {faqData.map((faq, index) => (
        <FAQItem
          key={index}
          question={faq.question}
          answer={faq.answer}
        ></FAQItem>
      ))}
      <ContactDiv/>
    </div>
  );
};

export default FAQ;
