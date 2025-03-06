import styled from "styled-components";

const NoBusAvailableContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    height: 150px;
    gap: 10px;
    color: #8a8a8a;
`

const DeadEmoji = styled.img`
    width: 70px;
`

export default function NoBusAvailable(){
    return (
        <NoBusAvailableContainer>
            <DeadEmoji src="dead.svg"/>
            <p>현재 이용가능한 버스가 없습니다</p>
        </NoBusAvailableContainer>
    )
}