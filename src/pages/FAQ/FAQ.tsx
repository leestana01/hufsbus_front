// FAQ 메인 페이지

import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import ContactDiv from "../FAQ/components/ContactDiv/ContactDiv";
import { TitleContainer } from "./FAQ.styled";
import FAQItem from "./components/FAQItem/FAQItem";

const FAQ: React.FC = () => {
  const faqData = [
    {
      question: "서비스 운영 시간은 어떻게 되나요?",
      answer:
        "서비스 자체는 24시간 제공됩니다.\n다만 실시간 데이터는 교통정보 시스템의 상황에 따라\n지연될 수 있습니다.",
    },
    {
      question: "통학 및 교내 셔틀버스(빵차)에 대한 정보도 제공되나요?",
      answer:
        "현재는 광역버스에 한정된 정보만 제공드리고 있으나,\n추후 업데이트를 통한 지원을 계획 중에 있습니다.",
    },
    {
      question: "서비스에 접속되지 않을 때가 있어요.",
      answer:
        "점검으로 인한 일시적인 접속 장애가 발생할 수 있습니다.\n\n점검은 주로 버스 막차 시간이 지난 뒤에 진행하고 있으니 이 점 참고해 주시기 바랍니다.",
    },
    {
      question: "제공되는 정보가 실제와 다른 것 같아요.",
      answer: `본 서비스는 공공데이터 API 및 자체 알고리즘을 활용하여 이용자분들께 최대한 정확한 정보를 제공해 드리고자 하고 있습니다.\n\n그러나 간혹 통신 상태나 교내 축제, 기상 상황 등 특수\n상황에 따라 약간의 오차가 발생할 수 있으며, 해당 부분에 대해서는 지속적으로 모니터링하며 오차를 최소화할 수\n있도록 노력하겠습니다.`,
    },
    {
      question: "서비스는 무료인가요?",
      answer:
        "네, 본 서비스는 현재 무료로 제공되며,\n학생 및 교직원 등 누구나 자유롭게 이용할 수 있습니다.",
    },
    {
      question: "다른 학교의 버스 정보도 제공되나요?",
      answer:
        "본 서비스는 현재 한국외국어대학교 글로벌캠퍼스의\n버스 정보만 제공드리고 있으나, 추후 업데이트를\n통하여 타 학교 버스 정보도 제공드리는 것을 계획 중에\n있습니다.",
    },
    {
      question: "다른 언어(영어 등)로도 지원하나요?",
      answer:
        "현재는 한국어만 지원하고 있습니다.\n하지만 더 많은 이용자들의 편의를 위해 영어 및 기타 언어 버전을 마련해 보는 것을 논의 중에 있습니다.",
    },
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
      <ContactDiv />
    </div>
  );
};

export default FAQ;
