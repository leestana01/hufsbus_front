import { useNavigate } from "react-router-dom";
import { HomeButton, HomeButtonContainer } from "./AdminHome.styled";
import { FaHome } from "react-icons/fa";

const AdminHome = () => {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/admin-only");
  };

  return (
    <HomeButtonContainer>
      <div></div>
      <HomeButton onClick={handleHomeClick}>
        <FaHome />
      </HomeButton>
    </HomeButtonContainer>
  );
};

export default AdminHome;
