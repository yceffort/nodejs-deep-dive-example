/**
 * 타입 변경으로 디옵티마이제이션을 유발하는 예제
 *
 * 실행: node examples/part1/1-1/1-1-10-deopt-trigger.js
 */
function calculate(x) {
  return x * 2 + 1
}

// 처음에는 정수로만 호출
for (let i = 0; i < 10000; i++) {
  calculate(i)
}
// 이 시점에서 calculate는 정수에 최적화됨

// 갑자기 문자열 전달
calculate('hello') // 디옵티마이제이션 발생!
