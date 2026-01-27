/**
 * 이벤트 루프와 JS 실행이 같은 스레드임을 확인하는 예제
 *
 * 실행: node examples/part1/1-3/1-3-5-same-thread-proof.js
 */
// examples/part1/1-3/1-3-5-same-thread-proof.js
const start = Date.now()

setImmediate(() => {
  console.log(`setImmediate: ${Date.now() - start}ms`)
})

// 동기 블로킹 - 이벤트 루프도 함께 블로킹됨
let sum = 0
for (let i = 0; i < 1e9; i++) {
  sum += i
}

console.log(`동기 작업 완료: ${Date.now() - start}ms`)
