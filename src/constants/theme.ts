// src/theme/theme.ts
const theme = {
  colors: {
    general: {
      primary: 'hotpink', // 일반적인 주요 색상
      secondary: '#FF9CCE', // 보조 색상
      hover: '#FFC0CB', // 옅은 색상
      background: '#FDF6F4', // 기본 배경 색상 (수정된 부분)
      text: '#333333', // 기본 텍스트 색상
      description: 'gray', // 기본 텍스트 색상
    },
    button: {
      default: '#EF7D97', // 기본 버튼 색상
      hover: '#FF867C', // 호버 시 색상
      disabled: '#D3D3D3', // 비활성화 색상
      text: '#ffffff', // 버튼 텍스트 색상
    },
    status: {
      success: '#28a745', // 성공 상태
      warning: '#ffc107', // 경고 상태
      error: '#dc3545', // 오류 상태
    },
    border: {
      light: '#f1f1f1', // 연한 테두리 색상
      dark: '#cccccc', // 어두운 테두리 색상
    },
  },
};

export default theme;