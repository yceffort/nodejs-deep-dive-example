/**
 * 타이머 정밀도 측정 예제
 *
 * 실행: node examples/part1/1-3/1-3-2-timer-precision.js
 */
// examples/part1/1-3/1-3-2-timer-precision.js
const start = Date.now()

setTimeout(() => {
  console.log(`100ms 타이머: 실제 ${Date.now() - start}ms 후 실행`)
}, 100)

setTimeout(() => {
  console.log(`200ms 타이머: 실제 ${Date.now() - start}ms 후 실행`)
}, 200)

setTimeout(() => {
  console.log(`0ms 타이머: 실제 ${Date.now() - start}ms 후 실행`)
}, 0)
