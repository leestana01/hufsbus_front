import styled from 'styled-components';

export const Container = styled.div`
    position: relative;
    display:flex;
    justify-content:center;
    align-items:center;
    overflow: auto;
`;

export const Content = styled.div`
    position: relative;
    
    width:100%;
    max-width:390px;
    min-height:100vh;
    overflow:auto;
    box-shadow:0px 0px 32px #0000002f;
    background-color: #ffffff;
`;

export const OutletContent = styled.div`
    position: relative;
    margin-top: 60px;
    max-height: calc(100vh - 60px);
    overflow:auto;
`