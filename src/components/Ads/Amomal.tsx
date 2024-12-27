import styled from "styled-components";

const AmomalContainer = styled.div`
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 150px;
    background-color: white;
    cursor: pointer;
`

const AmomalGif = styled.img`
    position: absolute;
    object-fit: cover;
    width: calc(100% + 8px);
    height: 100%;
    margin-left: -4px;
    clip-path: inset(0 4px 0 4px);
`

export default function Amomal() {
    return(
        <AmomalContainer onClick={() => window.open("https://amomal.kr")}>
            <AmomalGif src="/adimage/CryptoLetter.gif"/>
        </AmomalContainer>
    )
}