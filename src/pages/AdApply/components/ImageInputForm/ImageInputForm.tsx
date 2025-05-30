import { useState, useEffect } from "react";

import {
  Title,
  ImageInputWrapper,
  ImageInput,
  ImageInputFormContainer,
} from "./ImageInputForm.styled";

const ImageInputForm = ({
  setFile,
  setFileExtention,
  adType, // 광고 유형 받아옴
  resetForm, // 이미지 url 초기화를 위한 값
}: {
  setFile: (file: File) => void;
  setFileExtention: (ext: string) => void;
  adType: string;
  resetForm: boolean;
}) => {
  const [fileName, setFileName] = useState("선택된 파일이 없습니다");

  useEffect(() => {
    if (resetForm) {
      setFileName("선택된 파일이 없습니다");
    }
  }, [resetForm]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      setFileName("선택된 파일이 없습니다");
      return;
    }

    setFileName(file.name);
    setFile(file); // 부모로 파일 객체 전달

    const reader = new FileReader();
    reader.onloadend = (e) => {
      const arrayBuffer = e.target?.result as ArrayBuffer;

      if (arrayBuffer) {
        const uint8Array = new Uint8Array(arrayBuffer).subarray(0, 4);
        const magicNumber = Array.from(uint8Array)
          .map((b) => b.toString(16).padStart(2, "0").toUpperCase())
          .join(" ");

        const detectedExt =
          getExtensionFromMagic(magicNumber) ||
          file.name.split(".").pop()?.toLowerCase() ||
          "unknown";

        setFileExtention(detectedExt);
      }
    };

    reader.readAsArrayBuffer(file.slice(0, 4));
  };

  const getExtensionFromMagic = (magic: string): string | null => {
    const magicMap: Record<string, string> = {
      "FF D8 FF E0": "jpg",
      "FF D8 FF E1": "jpg",
      "FF D8 FF DB": "jpg",
      "89 50 4E 47": "png",
      "47 49 46 38": "gif",
    };
    return magicMap[magic] || null;
  };

  return (
    <ImageInputFormContainer>
      <Title>이미지 (
        {
          adType === "kakao"
            ? "350x175"
            : adType === "web"
            ? "350×100"
            : " 광고 유형을 먼저 선택해주세요 "
        }
      )</Title>
      <ImageInputWrapper>
        <ImageInput>
          찾아보기
          <input
            type="file"
            accept="image/*"
            onClick={(e) => {
              if (!adType) {
                alert("이미지 파일 선택 전 먼저 광고 유형을 선택해주세요.");
                e.preventDefault(); // 파일 선택창 열림 방지
              }
            }}
            onChange={handleFileChange}
          />
        </ImageInput>
        <div>{fileName}</div>
      </ImageInputWrapper>
    </ImageInputFormContainer>
  );
};

export default ImageInputForm;
