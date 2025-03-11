// 전송버튼 컴포넌트

import { StyledButton, ButtonWrapper } from "./SendButton.styled";

// props 설정해 onClick 전달
interface SendButtonProps {
  onClick?: () => void;
}

const SendButton: React.FC<SendButtonProps> = ({ onClick }) => {
  return (
  <ButtonWrapper>
  <StyledButton onClick={onClick}>전송</StyledButton></ButtonWrapper>);
};

export default SendButton;
