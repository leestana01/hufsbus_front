import { Outlet } from 'react-router-dom';
import { Container, Content, OutletContent } from './Mobile.styled';
import Header from '../Header/Header';

const Mobile = () => {

    return (
        <Container>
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