import styled from 'styled-components';

export const Container = styled.div`
    position: relative;
    display:flex;
    justify-content:center;
    align-items:center;
    overflow: auto;
    background: linear-gradient(to bottom right, #e3f2fd, #f9ebea);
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

export const BackgroundLogoContainer = styled.div`
    position: absolute;
    bottom: 50px;
    right: 50px;

    display: flex;
    flex-direction: column;
    align-items: end;

    h1 {
        font-weight: bold;
        font-size: 45px;
        color: #3498db;
    }

    img {
        width: 130px;
    }
`