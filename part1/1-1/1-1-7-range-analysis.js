/**
 * 범위 분석으로 배열 경계 검사를 제거하는 예제
 *
 * 실행: node examples/part1/1-1/1-1-7-range-analysis.js
 */
function sumArray(arr) {
  let sum = 0
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i] // 배열 접근
  }
  return sum
}
