// 텍스트 크기를 측정하는 유틸리티 함수
export const measureTextWidth = (
  text: string,
  fontSize = 16,
  fontFamily = 'system-ui, -apple-system, sans-serif',
): number => {
  // 캔버스를 사용하여 텍스트 크기 측정
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  if (!context) return text.length * 10; // fallback

  context.font = `600 ${fontSize}px ${fontFamily}`; // font-weight: 600 반영
  const metrics = context.measureText(text);

  // 더 정확한 측정을 위해 약간의 여유를 둠
  return Math.ceil(metrics.width * 1.1);
};

// 텍스트 박스의 전체 크기 계산
export const calculateBoxDimensions = (text: string) => {
  const textWidth = measureTextWidth(text);
  const iconWidth = 32; // 아이콘 크기
  const iconMargin = 12; // 아이콘과 텍스트 사이 간격
  const horizontalPadding = 55 * 2; // 좌우 패딩

  const calculatedWidth =
    textWidth + iconWidth + iconMargin + horizontalPadding;
  const maxWidth = Math.min(window.innerWidth * 0.8, 600); // 화면 너비의 80% 또는 600px 중 작은 값

  const totalWidth = Math.max(
    Math.min(calculatedWidth, maxWidth),
    150, // 최소 너비
  );
  const totalHeight = 48; // 고정 높이 (상하 패딩 포함)

  return { width: totalWidth, height: totalHeight };
};
