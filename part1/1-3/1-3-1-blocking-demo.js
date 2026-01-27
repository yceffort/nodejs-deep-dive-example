/**
 * 이벤트 루프 블로킹 데모
 *
 * 실행: node examples/part1/1-3/1-3-1-blocking-demo.js
 */
// examples/part1/1-3/1-3-1-blocking-demo.js
const start = Date.now()

setTimeout(() => {
  console.log(`타이머 콜백: ${Date.now() - start}ms 후 실행`)
}, 100)

// 메인 스레드를 500ms 동안 블로킹
const blockUntil = Date.now() + 500
while (Date.now() < blockUntil) {
  // busy wait
}

console.log(`블로킹 완료: ${Date.now() - start}ms`)
