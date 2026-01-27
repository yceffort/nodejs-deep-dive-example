/**
 * 인라이닝과 상수 폴딩 예제
 *
 * 실행: node examples/part1/1-1/1-1-4-inlining-constant-folding.js
 */
function add(x, y) {
  return x + y
}

function calculate() {
  return add(1, 2)
}
