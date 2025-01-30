import React from 'react';
import { HeaderContainer } from './Header.styled';

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <h1>HUFS 버스 알림이</h1>
      <span>본 서비스는 한국외국어대학교와 무관합니다.</span>
    </HeaderContainer>
  );
};

export default Header;