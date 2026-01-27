/**
 * CPU 바운드 작업은 비동기로 빨라지지 않음을 보여주는 예제
 *
 * 실행: node examples/part1/1-3/1-3-5-async-not-faster.js
 */
// examples/part1/1-3/1-3-5-async-not-faster.js
function fibonacci(n) {
  if (n <= 1) return n
  return fibonacci(n - 1) + fibonacci(n - 2)
}

const start = Date.now()

// 동기 실행
console.log('동기 결과:', fibonacci(40))
console.log(`동기 소요 시간: ${Date.now() - start}ms`)

// 비동기로 바꿔도 빨라지지 않음
const start2 = Date.now()
setImmediate(() => {
  console.log('비동기 결과:', fibonacci(40))
  console.log(`비동기 소요 시간: ${Date.now() - start2}ms`)
})
