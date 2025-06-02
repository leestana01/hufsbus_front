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
                <NavButton onClick={() => navigate('/admin-only/ads/web')}>
                    {/* 웹 광고 승인, 거절하는 곳으로 이동*/}
                    웹 광고 요청 목록
                </NavButton>
                <NavButton onClick={() => navigate('/admin-only/ads/kakao')}> 
                    {/* 챗봇 광고 승인, 거절하는 곳으로 이동*/}
                    챗봇 광고 요청 목록 
                </NavButton>
                <NavButton onClick={() => navigate('/admin-only/ads/edit/web')}>
                    Web 광고 게시 / 수정
                </NavButton>
                <NavButton onClick={() => navigate('/admin-only/ads/edit/kakao')}>
                    Chatbot 광고 게시 / 수정
                </NavButton>
            </ButtonContainer>
        </TitleContainer>
    );
};

export default Admin;