// FAQ 리스트 컴포넌트 스타일

import styled from "styled-components";

// Q, A 감싸는 컨테이너
export const FAQContainer = styled.div`
  margin: 0 20px 0 20px;
`;

// Q 전체 감싸는 컨테이너 (Q, 질문 제목, 토글 아이콘)
export const QuestionContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #e8e8e8;
  justify-content: space-between;

  p {
    font-size: 12px;
    font-weight: bold;
    margin-left: 10px;
  }
`;

// Q 로고, 질문 제목 두 개만 감싸는 컨테이너
export const LeftWrapper = styled.div`
  display: flex;
  align-items: center;
`;

// A만 감싸는 컨테이너
export const AnswerContainer = styled.div`
  border-bottom: 1px solid #888888;
  display: flex;
  align-items: flex-start;
  padding: 10px;
  background: #ebf5fb;

  p {
    width: 260px;
    font-size: 12px;
    margin: 0 0px 0 10px;
    line-height: 15px;
  }
`;

// 화살표 아이콘 스타일링
export const ArrowIcon = styled.div`
  font-size: 20px;
  color: #818181;
`;
