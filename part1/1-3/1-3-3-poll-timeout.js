/**
 * poll phase 타임아웃 계산 확인 예제
 *
 * 실행: node examples/part1/1-3/1-3-3-poll-timeout.js
 */
// examples/part1/1-3/1-3-3-poll-timeout.js
const start = Date.now()
const elapsed = () => `${Date.now() - start}ms`

setTimeout(() => {
  console.log(`[${elapsed()}] 타이머 1 실행 (100ms 예약)`)
}, 100)

setTimeout(() => {
  console.log(`[${elapsed()}] 타이머 2 실행 (300ms 예약)`)
}, 300)

setTimeout(() => {
  console.log(`[${elapsed()}] 타이머 3 실행 (500ms 예약)`)
}, 500)

console.log(`[${elapsed()}] 스크립트 시작 - I/O 작업 없음`)
