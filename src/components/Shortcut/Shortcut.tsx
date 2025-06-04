import { FaChevronRight } from "react-icons/fa";
import { ListDiv, StyledLink } from "./Shortcut.styled";

export const alertPreparing = () => {
  window.alert("서비스 준비중입니다.");
};

const Shortcut = () => {
  return (
    <div>
      <h3 style={{ fontSize: "20px", fontWeight: "Bold" }}>바로가기</h3>
      <StyledLink to={"/ads/apply"}>
        {/* <StyledLink onClick={alertPreparing} to={""}> */}
        <ListDiv>
          광고 신청 바로가기 <FaChevronRight />
        </ListDiv>
      </StyledLink>

      <StyledLink to={"/faq"}>
      {/* <StyledLink onClick={alertPreparing} to={""}> */}
        <ListDiv>
          FAQ 바로가기 <FaChevronRight />
        </ListDiv>
      </StyledLink>

      {/* <StyledLink to={"/contact"}> */}
      <StyledLink onClick={alertPreparing} to={""}>
        <ListDiv>
          문의하기 / 버그 제보하기 <FaChevronRight />
        </ListDiv>
      </StyledLink>

      <StyledLink to={"/privacypolicy"}>
      {/* <StyledLink onClick={alertPreparing} to={""}> */}
        <ListDiv>
          개인정보 처리방침 <FaChevronRight />
        </ListDiv>
      </StyledLink>
    </div>
  );
};
export default Shortcut;
