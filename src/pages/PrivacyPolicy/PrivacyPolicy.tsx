import styled from 'styled-components';

// 스타일드 컴포넌트 정의
const PolicyContainer = styled.div`
  max-width: 800px;
  padding: 20px;
  font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif;
  line-height: 1.7;
  color: #333;

  @media (max-width: 768px) {
    margin: 20px;
    padding: 15px;
  }
`;

const PolicyTitle = styled.h1`
  font-size: 28px;
  color: #2c3e50;
  text-align: center;
  margin-bottom: 30px;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`;

const SectionTitle = styled.h2`
  font-size: 22px;
  color: #34495e;
  margin-top: 35px;
  margin-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
  padding-bottom: 8px;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 20px;
    margin-top: 30px;
    margin-bottom: 10px;
  }
`;

const SubSectionTitle = styled.h3`
  font-size: 18px;
  color: #555;
  margin-top: 25px;
  margin-bottom: 10px;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 16px;
    margin-top: 20px;
    margin-bottom: 8px;
  }
`;

const PolicyParagraph = styled.p`
  margin-bottom: 15px;
  text-align: justify;
`;

const PolicyList = styled.ul`
  list-style: disc;
  margin-left: 25px;
  margin-bottom: 15px;
`;

const PolicyListItem = styled.li`
  margin-bottom: 8px;
`;

const BoldText = styled.strong`
  font-weight: bold;
`;

const ContactInfo = styled.div`
  margin-top: 30px;
  padding: 15px;
  background-color: #f9f9f9;
  border: 1px dashed #e0e0e0;
  border-radius: 5px;
`;


// React 컴포넌트 정의
const PrivacyPolicy = () => {
  return (
    <PolicyContainer>
      <PolicyTitle>개인정보처리방침 (hufsbus.kr)</PolicyTitle>

      <PolicyParagraph>
        이 개인정보처리방침은 HUFSBUS(이하 "<BoldText>본 사이트</BoldText>")가 사용자(이하 "<BoldText>이용자</BoldText>")의 개인정보를 어떻게 수집, 이용, 보관 및 보호하는지 명시합니다.
      </PolicyParagraph>

      <SectionTitle>1. 수집하는 개인정보 항목</SectionTitle>
      <PolicyParagraph>본 사이트는 서비스 제공을 위해 다음과 같은 개인정보를 수집합니다.</PolicyParagraph>
      <SubSectionTitle>서비스 이용 시 수집되는 정보:</SubSectionTitle>
      <PolicyList>
        <PolicyListItem>
          <BoldText>Google Analytics를 통해 수집되는 정보:</BoldText> IP 주소, 브라우저 종류 및 OS, 방문 일시, 서비스 이용 기록(페이지 뷰, 세션 수 등), 방문 경로 등 (이 정보는 이용자를 식별할 수 없는 형태로 수집되며, 서비스 개선 및 이용 통계 분석 목적으로 활용됩니다.)
        </PolicyListItem>
      </PolicyList>
      <SubSectionTitle>이용자가 자발적으로 제공하는 정보:</SubSectionTitle>
      <PolicyList>
        <PolicyListItem>
          <BoldText>문의사항, 버그 신고, 건의사항 등 연락 시:</BoldText> 이메일 주소, 기타 이용자가 자발적으로 제공하는 정보 (예: 문의 내용, 기기 정보 등)
        </PolicyListItem>
        <PolicyListItem>
          <BoldText>광고 신청 시:</BoldText> 이름, 전화번호, 이메일 주소, 기타 광고 신청 관련 정보 (예: 웹사이트 주소, 광고 내용 등)
        </PolicyListItem>
      </PolicyList>

      <SectionTitle>2. 개인정보의 수집 및 이용 목적</SectionTitle>
      <PolicyParagraph>본 사이트는 수집한 개인정보를 다음의 목적으로만 이용합니다.</PolicyParagraph>
      <SubSectionTitle>서비스 제공 및 개선:</SubSectionTitle>
      <PolicyList>
        <PolicyListItem>이용자에게 실시간 버스 도착 정보 등 본 사이트의 서비스를 제공합니다.</PolicyListItem>
        <PolicyListItem>서비스 이용 통계 분석 및 기능 개선, 오류 해결, 새로운 서비스 개발에 활용합니다.</PolicyListItem>
      </PolicyList>
      <SubSectionTitle>이용자 관리 및 커뮤니케이션:</SubSectionTitle>
      <PolicyList>
        <PolicyListItem>이용자의 문의사항, 버그 신고, 건의사항 등에 대한 응대 및 처리를 합니다.</PolicyListItem>
        <PolicyListItem><BoldText>광고 신청 접수 및 처리, 광고 관련 상담 및 안내를 제공합니다.</BoldText></PolicyListItem>
      </PolicyList>
      <SubSectionTitle>기타:</SubSectionTitle>
      <PolicyList>
        <PolicyListItem>법령 및 약관 위반 이용자에 대한 제재 조치 등 서비스 운영에 필요한 조치를 취합니다.</PolicyListItem>
      </PolicyList>

      <SectionTitle>3. 개인정보의 보유 및 이용 기간</SectionTitle>
      <PolicyParagraph>이용자의 개인정보는 원칙적으로 개인정보의 수집 및 이용 목적이 달성되면 <BoldText>지체 없이 파기합니다.</BoldText></PolicyParagraph>
      <PolicyParagraph>다만, 다음의 정보는 아래의 사유로 명시된 기간 동안 보존합니다.</PolicyParagraph>
      <PolicyList>
        <PolicyListItem>
          <BoldText>광고 신청 관련 정보 (이름, 전화번호, 이메일 등):</BoldText>
          <PolicyList>
            <PolicyListItem>보존 사유: 광고 신청 접수, 상담 및 처리 기록 보존, 잠재적 광고 계약 체결 및 이행을 위함.</PolicyListItem>
            <PolicyListItem>보존 기간: 광고 신청일로부터 3년</PolicyListItem>
          </PolicyList>
        </PolicyListItem>
        <PolicyListItem>
          <BoldText>Google Analytics를 통해 수집된 정보:</BoldText> 서비스 이용 통계 분석 목적 달성 시 또는 Google Analytics 데이터 보존 정책에 따름.
        </PolicyListItem>
        <PolicyListItem>
          <BoldText>그 외 이용자가 자발적으로 제공한 문의 및 상담 기록:</BoldText> 문의 처리 완료 후 1년 보관 후 파기.
        </PolicyListItem>
        <PolicyListItem>
          <BoldText>관련 법령에 따라 보존할 필요가 있는 경우:</BoldText> 해당 법령에서 정한 기간 동안 개인정보를 보존합니다. (예: 전자상거래 등에서의 소비자보호에 관한 법률, 통신비밀보호법 등)
        </PolicyListItem>
      </PolicyList>

      <SectionTitle>4. 개인정보의 파기 절차 및 방법</SectionTitle>
      <PolicyParagraph>개인정보는 목적 달성 후 별도의 DB로 옮겨져(종이의 경우 별도의 서류함) 관계 법령에 따라 일정 기간 저장된 후 파기됩니다. 별도 DB로 옮겨진 개인정보는 법률에 의한 경우가 아니고서는 보유되는 이외의 다른 목적으로 이용되지 않습니다.</PolicyParagraph>
      <PolicyList>
        <PolicyListItem><BoldText>전자적 파일 형태:</BoldText> 복구 및 재생이 불가능하도록 기술적인 방법을 사용하여 완전 삭제합니다.</PolicyListItem>
        <PolicyListItem><BoldText>종이 문서 형태:</BoldText> 분쇄하거나 소각하여 파기합니다.</PolicyListItem>
      </PolicyList>

      <SectionTitle>5. 개인정보의 제3자 제공</SectionTitle>
      <PolicyParagraph>본 사이트는 이용자의 개인정보를 <BoldText>원칙적으로 외부에 제공하지 않습니다.</BoldText> 다만, 다음과 같은 경우에는 예외로 합니다.</PolicyParagraph>
      <PolicyList>
        <PolicyListItem>이용자가 사전에 동의한 경우</PolicyListItem>
        <PolicyListItem>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</PolicyListItem>
      </PolicyList>

      <SectionTitle>6. 개인정보 처리 위탁</SectionTitle>
      <PolicyParagraph>본 사이트는 원칙적으로 개인정보 처리 업무를 외부에 위탁하지 않습니다. 향후 개인정보 처리 위탁이 필요할 경우, 위탁 대상자와 위탁 업무 내용을 이용자에게 알리고 사전 동의를 받도록 하겠습니다.</PolicyParagraph>

      <SectionTitle>7. 이용자 및 법정대리인의 권리 및 그 행사 방법</SectionTitle>
      <PolicyParagraph>이용자는 언제든지 등록되어 있는 자신의 개인정보를 조회하거나 수정할 수 있으며, 개인정보 처리에 대한 동의 철회(회원 탈퇴)를 요청할 수 있습니다.</PolicyParagraph>
      <PolicyParagraph>권리 행사는 본 사이트의 "문의하기" 기능을 통해 요청하시거나, 본 개인정보처리방침 하단에 명시된 연락처로 연락하시면 지체 없이 조치하겠습니다.</PolicyParagraph>

      <SectionTitle>8. 개인정보 자동 수집 장치의 설치·운영 및 그 거부에 관한 사항</SectionTitle>
      <PolicyParagraph>본 사이트는 서비스 이용 통계 분석 및 개선을 위해 '<BoldText>쿠키(Cookie)</BoldText>'를 사용합니다. 쿠키는 웹사이트를 운영하는데 이용되는 서버가 이용자의 컴퓨터 브라우저에 보내는 작은 기록 파일로서 이용자의 컴퓨터 하드디스크에 저장됩니다.</PolicyParagraph>
      <SubSectionTitle>쿠키의 사용 목적:</SubSectionTitle>
      <PolicyList>
        <PolicyListItem>
          <BoldText>Google Analytics:</BoldText> 이용자의 방문 기록, 이용 형태 등을 분석하여 서비스 최적화 및 개선에 활용합니다. Google Analytics는 이용자를 식별할 수 없는 비식별 정보를 수집하며, Google의 개인정보처리방침에 따라 처리됩니다.
        </PolicyListItem>
      </PolicyList>
      <SubSectionTitle>쿠키 설정 거부 방법:</SubSectionTitle>
      <PolicyParagraph>이용자는 쿠키 설치에 대한 선택권을 가지고 있습니다. 따라서 웹 브라우저에서 옵션을 설정함으로써 모든 쿠키를 허용하거나, 쿠키가 저장될 때마다 확인을 거치거나, 아니면 모든 쿠키의 저장을 거부할 수도 있습니다.</PolicyParagraph>
      <PolicyList>
        <PolicyListItem><BoldText>설정 방법 예시:</BoldText></PolicyListItem>
        <PolicyListItem><BoldText>Internet Explorer:</BoldText> 웹 브라우저 상단의 도구 {">"} 인터넷 옵션 {">"} 개인정보</PolicyListItem>
        <PolicyListItem><BoldText>Chrome:</BoldText> 웹 브라우저 우측 상단 설정 아이콘 {">"} 설정 {">"} 개인정보 및 보안 {">"} 쿠키 및 기타 사이트 데이터</PolicyListItem>
        <PolicyListItem><BoldText>Firefox:</BoldText> 웹 브라우저 상단 메뉴 {">"} 설정 {">"} 개인정보 및 보안 {">"} 쿠키 및 사이트 데이터</PolicyListItem>
      </PolicyList>

      <SectionTitle>9. 개인정보 보호 책임자 및 담당 부서</SectionTitle>
      <PolicyParagraph>본 사이트는 이용자의 개인정보를 보호하고 개인정보와 관련한 불만을 처리하기 위하여 아래와 같이 개인정보 보호 책임자 및 담당 부서를 지정하고 있습니다.</PolicyParagraph>
      <ContactInfo>
        <PolicyParagraph><BoldText>개인정보 보호 책임자:</BoldText> 이수혁</PolicyParagraph>
        <PolicyParagraph><BoldText>문의처:</BoldText> leestana01@naver.com</PolicyParagraph>
      </ContactInfo>

      <SectionTitle>10. 개인정보처리방침 변경에 관한 사항</SectionTitle>
      <PolicyParagraph>이 개인정보처리방침은 시행일로부터 적용되며, 법령 및 정책 또는 보안 기술의 변경에 따라 내용의 추가, 삭제 및 수정이 있을 경우에는 변경사항의 시행 7일 전부터 웹사이트를 통해 고지할 것입니다.</PolicyParagraph>
      <PolicyParagraph><BoldText>시행일:</BoldText> 2024년 6월 4일</PolicyParagraph>
    </PolicyContainer>
  );
};

export default PrivacyPolicy;