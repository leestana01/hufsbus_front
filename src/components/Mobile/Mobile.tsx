import { Outlet } from 'react-router-dom';
import { BackgroundLogoContainer, Container, Content, OutletContent } from './Mobile.styled';
import Header from '../Header/Header';

const Mobile = () => {
    return (
        <Container>
            <BackgroundLogoContainer>
                <img src={"/backgroundLogo.svg"} />
                <h1>HUFS 버스 알림이</h1>
            </BackgroundLogoContainer>
            <Content>
                <Header />
                <OutletContent>
                    <Outlet />
                </OutletContent>
            </Content>
        </Container>
    );
};

export default Mobile;