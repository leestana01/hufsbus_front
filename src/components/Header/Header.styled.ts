import styled from 'styled-components';

export const HeaderContainer = styled.div`
  position: fixed;
  top: 0;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  
  width: 100%;
  max-width: 330px;
  height: 60px;
  padding: 0 30px;
  background-color: white;
  border-bottom: 1px solid #e8e8e8;

  font-weight: bold;
  font-size: 24px;
  color: #3498db;

  span {
    font-weight: 100;
    font-size: 12px;
    color:rgb(190, 190, 190);
  }
`