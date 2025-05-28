import styled from 'styled-components';

const NoticeBar = () => {
    return (
        <NoticeBarWrapper>
            <BarWrapper style={{ backgroundColor: '#eef6ff' }}>
                <ColorStrip />
                <NoticeText>
                    앱을 설치하고 편하게 접속하세요!<br/>
                    안드로이드는 주소창 설치, 아이폰은 '공유하기'-'홈화면 추가'
                </NoticeText>
            </BarWrapper>
        </NoticeBarWrapper>
    );
};

export default NoticeBar;

const NoticeBarWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const BarWrapper = styled.div`
    position: relative;
    display: flex;
    flex-direction: row;

    justify-content: flex-start;
    align-items: center;

    background-color: #f9f9f9;
    padding: 8px 0;
    padding-left: 12px;
`;

const ColorStrip = styled.div`
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background-color: ${props => props.color || '#007aff'};
`;

const NoticeText = styled.p`
    font-size: 14px;
    color: #333;
`;