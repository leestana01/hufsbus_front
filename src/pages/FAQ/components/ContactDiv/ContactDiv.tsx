// 원하는 내용이 없나요? 컴포넌트

import { alertPreparing } from "../../../../components/Shortcut/Shortcut";
import { ContactWrapper } from "./ContactDiv.styled";
import { Link } from "react-router-dom";

const ContactDiv = () => {
  return (
    <ContactWrapper>
      <p style={{ fontWeight: "bold", alignSelf: "flex-start" }}>
        💡 원하는 내용이 없나요?
      </p>
      <p style={{ fontSize: "12px", alignSelf: "flex-start" }}>
        아래 버튼을 통해 문의 글을 남겨주세요!
      </p>
      {/* <Link to={"/contact"} */}
      <Link to={""} onClick={alertPreparing}>
        <button>문의하기 / 버그 제보하기</button>
      </Link>
    </ContactWrapper>
  );
};

export default ContactDiv;
