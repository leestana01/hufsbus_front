// 이미지 파일, 전달사항 컴포넌트

import { useState } from "react";

import {
  Title,
  ImageInputWrapper,
  ImageInput,
  StyledTextArea,
} from "./ImageContentInputForm.styled";

const ImageContentInputForm = ({
  setFileExtention, // 부모로 파일 확장자명 전달하기 위한 함수 prop 추가
  setContent, // 부모로 content를 전달하기 위한 함수 prop 추가
}: {
  setFileExtention: (file: string) => void; // 파일 확장자명 업데이트할 함수 prop (type: string)
  setContent: (content: string) => void; // 전달사항을 업데이트할 함수 prop (type: string)
}) => {
  const [fileName, setFileName] = useState("선택된 파일이 없습니다"); // 파일명 상태 "선택된 파일이 없습니다"로 초기화

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    // 파일 미선택(undefined)시 대체 데이터
    if (!file) {
      setFileName("선택된 파일이 없습니다");
      return;
    }

    // 파일 선택시 파일명 보여줌
    setFileName(file.name);

    // Magic Number 활용해 파일에서 확장자 추출
    const reader = new FileReader(); // 입력한 파일 읽기 위한 FileReader 객체 생성
    reader.onloadend = (e) => {
      const arrayBuffer = e.target?.result as ArrayBuffer; // ArrayBuffer 형식으로 파일 읽어옴
      if (arrayBuffer) {
        const uint8Array = new Uint8Array(arrayBuffer).subarray(0, 4); // 파일의 앞 4바이트를 uint8Array로 반환

        // 읽어온 4바이트 16진수로 변환 (FF D8 FF E0 형식)
        const magicNumber = Array.from(uint8Array)
          .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
          .join(" ");

        console.log("파일 매직 넘버: ", magicNumber); // 파일 매직 넘버 콘솔 확인용 (추후 삭제 가능)

        // Magic Number로 파일 확장자 추출
        const detectedExt =
          getExtensionFromMagic(magicNumber) ||
          file.name.split(".").pop() || // Magic Number로 찾지 못하면 파일명에서 추출 (apple.jpg.png인 경우 png가 추출됨)
          "unknown"; // 추출 불가시 "unknown"

        console.log("실제 파일 확장자: ", detectedExt); // 파일 확장자 출력 콘솔 확인용 (추후 삭제 가능)

        // 부모(AdApply.tsx)로 확장자명 전달
        setFileExtention(detectedExt);
      }
    };
    reader.readAsArrayBuffer(file.slice(0, 4));
  };

  // 사용자가 입력한 파일에서 추출된 Magic Number를 미리 정의된 Magic Number와 비교하기 위한 함수
  const getExtensionFromMagic = (magic: string): string | null => {
    const magicMap: Record<string, string> = {
      "FF D8 FF E0": "jpg",
      "FF D8 FF E1": "jpg",
      "89 50 4E 47": "png",
      "47 49 46 38": "gif",
    };
    return magicMap[magic] || null;
  };
  const handleContentChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    // 전달사항이 변경될 때 부모 컴포넌트로 전달
    setContent(event.target.value);
  };

  return (
    <div>
      <Title>이미지 (360*100)</Title>
      <ImageInputWrapper>
        <ImageInput>
          찾아보기
          <input type="file" onChange={handleFileChange} />
        </ImageInput>
        <div>{fileName}</div>
      </ImageInputWrapper>

      <div>
        <Title>전달사항</Title>
        <StyledTextArea onChange={handleContentChange} />{" "}
        {/* 전달사항 변경 시 부모로 전달 */}
      </div>
    </div>
  );
};

export default ImageContentInputForm;
