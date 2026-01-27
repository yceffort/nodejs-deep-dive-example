/**
 * 예제 1.4.30 플랫폼 간 동일한 실행 순서
 * 실행: node examples/part1/1-4/1-4-4-cross-platform-order.js
 */
// examples/part1/1-4/1-4-4-cross-platform-order.js
// 브라우저와 Node.js 모두에서 동일하게 실행
console.log('1. 동기')

queueMicrotask(() => {
  console.log('3. 마이크로태스크')
})

Promise.resolve().then(() => {
  console.log('4. Promise')
})

console.log('2. 동기')

// 출력 (브라우저 & Node.js 동일):
// 1. 동기
// 2. 동기
// 3. 마이크로태스크
// 4. Promise
