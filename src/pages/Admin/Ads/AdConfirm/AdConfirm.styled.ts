import styled from "styled-components";

// 광고 승인 페이지 전체 컨테이너
export const TitleContainer = styled.div`
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;
`;

export const AdInfoContainer = styled.div`
  margin-top: 10px;
  padding: 10px 5px 0px 5px;
`;

export const InfoItemContainer = styled.div`
  display: flex;
  border-bottom: 1px solid #eee;
  padding: 15px 0;
`;

// 광고 정보 라벨 (유형, 이름, 전화번호 ... )
export const InfoLabel = styled.div`
  width: 95px;
  color: #555555;
  font-size: 16px;
`;

// 광고 정보 값
export const InfoValue = styled.div`
  flex: 1;
  font-size: 14px;
`;

// 이미지 미리보기 컨테이너
export const ImagePreviewContainer = styled.div`
  margin-top: 20px;
`;

export const PreviewLabel = styled.div`
  color: #555555;
  font-size: 16px;
  margin-bottom: 10px;
`;

export const PreviewImage = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  border: 1px solid #eee;
`;

// "이동해보기" 버튼
export const RedirectButton = styled.button`
  background-color: #fff;
  border: 1px solid #3498DB;
  color: #3498DB;
  padding: 5px 10px;
  margin-right: 5px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: #f8f8f8;
  }
`;

// 승인버튼, 거절버튼 컨테이너
export const ButtonContainer = styled.div`
  margin-top: 20px;
  display: flex;
  gap: 10px;
  justify-content: center;
  padding: 0px 5px;
`;

// 승인버튼
export const ApproveButton = styled.button`
  padding: 8px 0;
  flex: 1;
  max-width: none;
  background: white;
  color: #3498DB;
  border: 1px solid #3498DB;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color:rgb(210, 238, 255);
  }
`;

// 거절버튼
export const RejectButton = styled.button`
  padding: 8px 0;
  flex: 1;
  max-width: none;
  background: white;
  color: #FD7070;
  border: 1px solid #FD7070;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: #fff0f0;
  }
`;
