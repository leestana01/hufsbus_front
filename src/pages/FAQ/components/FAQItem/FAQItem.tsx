// FAQ 리스트 컴포넌트

import React, { useState } from "react";
import {
  ArrowIcon,
  FAQContainer,
  QuestionContainer,
  AnswerContainer,
  LeftWrapper,
} from "./FAQItem.styled";
import { SlArrowDown, SlArrowUp } from "react-icons/sl";
import Q from "../../../../assets/Q.svg?react";
import A from "../../../../assets/A.svg?react";

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false); // 토글 오픈 상태 : default - false

  return (
    <FAQContainer>
      {/* 클릭시 토글 오픈 */}
      <QuestionContainer onClick={() => setIsOpen(!isOpen)}>
        <LeftWrapper>
          <Q />
          <p>{question}</p>
        </LeftWrapper>
        {/* A 펼친 상태면 위 화살표, 닫은 상태면 아래 화살표 아이콘 띄우기 */}
        <ArrowIcon>{isOpen ? <SlArrowUp /> : <SlArrowDown />}</ArrowIcon>
      </QuestionContainer>
      {isOpen && (
        <AnswerContainer>
          <A />
          <p>
            {answer.split("\n").map(
              (
                line,
                index // 줄바꿈 처리 가능하도록 변경
              ) => (
                <span key={index}>
                  {line}
                  <br />
                </span>
              )
            )}
          </p>
        </AnswerContainer>
      )}
    </FAQContainer>
  );
};

export default FAQItem;
