import { StyledButton } from "./SendButton.styled";

// props 설정해 onClick 전달
interface SendButtonProps {
  onClick?: () => void;
}

const SendButton: React.FC<SendButtonProps> = ({ onClick }) => {
  return <StyledButton onClick={onClick}>전송</StyledButton>;
};

export default SendButton;
