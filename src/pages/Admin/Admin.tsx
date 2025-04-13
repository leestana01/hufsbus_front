// 관리자 페이지 메인
// route : /admin


import { ShortcutTitle } from "../../components/Shortcut/Shortcut.styled";
import { TitleContainer } from "./Ads/AdList/AdList.styled";
import { useNavigate } from "react-router-dom";
import { NavButton, ButtonContainer } from "./Admin.styled";

const Admin = () => {
    const navigate = useNavigate();

    return (
        <TitleContainer>
            <ShortcutTitle>관리자 페이지</ShortcutTitle>
            <ButtonContainer>
                <NavButton onClick={() => navigate('/admin/ads')}>
                    광고 요청 목록
                </NavButton>
                <NavButton onClick={() => navigate('/admin/web')}>
                    Web 광고 게시 / 수정
                </NavButton>
                <NavButton onClick={() => navigate('/admin/chatbot')}>
                    Chatbot 광고 게시 / 수정
                </NavButton>
            </ButtonContainer>
        </TitleContainer>
    );
};

export default Admin;