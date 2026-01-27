/**
 * 타입 일관성을 바탕으로 추측적 최적화를 유도하는 예제
 *
 * 실행: node examples/part1/1-1/1-1-8-speculative-optimization.js
 */
function add(a, b) {
  return a + b
}

// 이 함수가 10,000번 호출된다고 가정
for (let i = 0; i < 10000; i++) {
  add(i, i + 1) // 항상 정수로 호출
}
