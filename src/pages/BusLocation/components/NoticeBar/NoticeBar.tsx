import styled from 'styled-components';

const NoticeBar = () => {
    return (
        <BarWrapper>
            <ColorStrip />
            <NoticeText>접속할 때마다 나타나는 창, 불편하셨죠?<br/>편하게 이용하실 수 있도록 제거했습니다!</NoticeText>
        </BarWrapper>
    );
};

export default NoticeBar;

const BarWrapper = styled.div`
    display: flex;
    flex-direction: row;

    justify-content: flex-start;
    align-items: center;

    background-color: #f9f9f9;
    height: 40px;
`;

const ColorStrip = styled.div`
    width: 3px;
    height: 100%;
    background-color: #007aff;
    margin-right: 12px;
`;

const NoticeText = styled.p`
    font-size: 14px;
    color: #333;
`;