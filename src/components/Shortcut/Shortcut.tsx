import { FaChevronRight } from "react-icons/fa";
import { ListDiv, StyledLink } from "./Shortcut.styled";

const Shortcut = () => {
  return (
    <div>
      <h3 style={{ fontSize: "20px", fontWeight: "Bold" }}>바로가기</h3>
      <StyledLink to={"/advertise/apply"}>
        <ListDiv>
          광고 신청 바로가기 <FaChevronRight />
        </ListDiv>
      </StyledLink>

      <StyledLink to={"/faq"}>
        <ListDiv>
          FAQ 바로가기 <FaChevronRight />
        </ListDiv>
      </StyledLink>

      <StyledLink to={"/request"}>
        <ListDiv>
          문의하기 / 버그 제보하기 <FaChevronRight />
        </ListDiv>
      </StyledLink>
    </div>
  );
};
export default Shortcut;
