import { useState } from "react";
import { Title } from "../ImageInputForm/ImageInputForm.styled";
import { StyledTextArea } from "./ContentinputForm.styled";

const ContentInputForm = ({
  setContent,
  title="",
}: {
  setContent: (content: string) => void;
  title?: string;
}) => {
  const [content, setContentState] = useState("");

  const handleContentChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const value = event.target.value;
    setContentState(value);
    setContent(value);
  };

  return (
    <div>
      <Title>{title}</Title>
      <StyledTextArea value={content} onChange={handleContentChange} />
    </div>
  );
};

export default ContentInputForm;
