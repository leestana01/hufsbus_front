// 관리자 페이지 광고 게시 / 수정 스타일

import styled from "styled-components";

// 공통 광고 관리 컴포넌트
export const AdManagerContainer = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 1.5rem auto;
`;

export const AdManagerItem = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  padding: 1.2rem 0 1.2rem 0.1rem;
  margin-bottom: 1rem;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  cursor: grab;
  transition: all 0.2s ease;

  &:before {
    content: "⋮";
    position: absolute;
    left: 0.5rem;
    top: 50%;
    transform: translateY(-50%);
    color: #888;
    font-size: 1.2rem;
    cursor: grab;
  }

  &:hover {
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }

  &:active {
    cursor: grabbing;
    &:before {
      cursor: grabbing;
    }
    transform: translateY(0);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }
`;

export const AdManagerTitle = styled.div`
  margin-bottom: 1rem;
  width: 100%;
  box-sizing: border-box;
  padding: 0 3rem 0 2rem;
  font-size: 14px;
  color: #888888;

  label {
    font-size: 16px;
    display: block;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    &:focus {
      outline: none;
      border-color: #3498db;
    }
  }
`;

export const AdManagerLink = styled.div`
  margin-bottom: 1rem;
  width: 100%;
  box-sizing: border-box;
  padding: 0 3rem 0 2rem;
  font-size: 14px;
  color: #888888;

  label {
    display: block;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
    font-size: 16px;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    &:focus {
      outline: none;
      border-color: #3498db;
    }
  }
`;

export const AdManagerFileContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 0 1rem 2rem 2rem;
`;

export const AdManagerFileInfo = styled.div`
  font-size: 14px;
  color: #888888;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  label {
    font-size: 16px;
    display: block;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
  }
`;

export const AdManagerButtonGroup = styled.div`
  display: flex;
  position: absolute;
  gap: 5px;
  bottom: 1rem;
  right: 1rem;
`;

// 광고 제목
export const AdTitle = styled.div`
  margin-bottom: 1rem;
  width: 100%;
  box-sizing: border-box;
  padding: 0 3rem 0 2rem;
  font-size: 14px;
  color: #888888;

  label {
    font-size: 16px;
    display: block;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    &:focus {
      outline: none;
      border-color: #3498db;
    }
  }
`;

// 광고 링크
export const AdLink = styled.div`
  margin-bottom: 1rem;
  width: 100%;
  box-sizing: border-box;
  padding: 0 3rem 0 2rem;
  font-size: 14px;
  color: #888888;

  label {
    display: block;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
    font-size: 16px;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    &:focus {
      outline: none;
      border-color: #3498db;
    }
  }
`;

// 광고 이미지 첨부 컨테이너
export const FileContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  padding: 0 1rem 2rem 2rem;
`;

// 광고 이미지 파일 이름
export const FileInfo = styled.div`
  font-size: 14px;
  color: #888888;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  label {
    font-size: 16px;
    display: block;
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #333;
  }
`;

// 광고 이미지 삭제 버튼 클릭 시 나오는 모달
export const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

export const ModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 400px;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0;
`;

export const ModalButtons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
`;

// 광고 삭제 버튼 클릭 시 나오는 모달에서 "아니오", "예" 버튼 스타일
export const Button = styled.button<{ variant?: "primary" | "secondary" }>`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  background: ${(props) =>
    props.variant === "primary" ? "#007bff" : "#6c757d"};
  color: white;

  &:hover {
    background: ${(props) =>
      props.variant === "primary" ? "#0056b3" : "#5a6268"};
  }
`;

// 광고 제목 수정 시 입력 필드 스타일
export const EditableField = styled.input`
  border: 1px solid #ddd;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 1rem;
  width: 100%;
  box-sizing: border-box;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: #3498db;
  }
`;

// 파일 선택 버튼
export const FileButton = styled.button`
  background: white;
  color: #3498db;
  border: 1px solid #3498db;
  border-radius: 4px;
  padding: 0.3rem 0.5rem;
  margin-top: 0.6rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(52, 152, 219, 0.1);
    color: #3498db;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
    background-color: #f5f5f5;
    color: #a0a0a0;
    border-color: #a0a0a0;
  }
`;

// 수정, 삭제 버튼 그룹
export const ButtonGroup = styled.div`
  display: flex;
  position: absolute;
  gap: 5px;
  bottom: 1rem;
  right: 1rem;
`;

// 수정버튼
export const EditButton = styled.button`
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.4rem 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgb(41, 128, 185);
  }
`;

// 삭제버튼
export const DeleteButton = styled.button`
  background: #fd7070;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.4rem 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #e74c3c;
  }
`;
