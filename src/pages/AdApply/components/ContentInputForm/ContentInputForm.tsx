import { useState, useEffect } from "react";
import { Title } from "../ImageInputForm/ImageInputForm.styled";
import { StyledTextArea } from "./ContentinputForm.styled";

const ContentInputForm = ({
  setContent,
  title = "",
  reset = false, // 폼 초기화를 위한 값
}: {
  setContent: (content: string) => void;
  title?: string;
  reset?: boolean;
}) => {
  const [content, setContentState] = useState("");

  const handleContentChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const value = event.target.value;
    setContentState(value);
    setContent(value);
  };

  useEffect(() => {
    if (reset) {
      setContentState("");
    }
  }, [reset, setContent]);

  return (
    <div>
      <Title>{title}</Title>
      <StyledTextArea value={content} onChange={handleContentChange} />
    </div>
  );
};

export default ContentInputForm;
