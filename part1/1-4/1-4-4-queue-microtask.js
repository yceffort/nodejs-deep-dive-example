/**
 * 예제 1.4.24 queueMicrotask의 예제
 * 실행: node examples/part1/1-4/1-4-4-queue-microtask.js
 */
// examples/part1/1-4/1-4-4-queue-microtask.js
// 모든 플랫폼에서 동일하게 동작
queueMicrotask(() => {
  console.log('마이크로태스크 실행')
})
