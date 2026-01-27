/**
 * 이스케이프 분석으로 객체 할당이 제거되는 예제
 *
 * 실행: node examples/part1/1-1/1-1-5-escape-analysis.js
 */
function calculateDistance(x1, y1, x2, y2) {
  const p1 = { x: x1, y: y1 } // 이 객체는 함수를 벗어나지 않음
  const p2 = { x: x2, y: y2 } // 이 객체도 마찬가지

  const dx = p2.x - p1.x
  const dy = p2.y - p1.y
  return Math.sqrt(dx * dx + dy * dy)
}
