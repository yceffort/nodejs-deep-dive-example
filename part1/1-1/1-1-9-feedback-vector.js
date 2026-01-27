/**
 * 피드백 벡터 슬롯 예제
 *
 * 실행: node examples/part1/1-1/1-1-9-feedback-vector.js
 */
function calculate(x, y) {
  const sum = x + y // 슬롯 0: 덧셈 연산의 타입 정보
  const product = x * y // 슬롯 1: 곱셈 연산의 타입 정보
  return sum + product // 슬롯 2: 이 덧셈 연산의 타입 정보
}
