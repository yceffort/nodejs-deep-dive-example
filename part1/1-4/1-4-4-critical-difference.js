// examples/part1/1-4/1-4-4-critical-difference.js

// nextTick과 queueMicrotask의 결정적 차이를 보여주는 예제
// 핵심: Promise.then 내부에서 핸들러를 등록할 때 순서가 달라진다
// ESM top-level에서는 순서가 다르게 보일 수 있으므로 일반 콜백 경계에서 비교한다.
setImmediate(() => {
  process.nextTick(() => console.log('A. nextTick'))
  queueMicrotask(() => console.log('B. queueMicrotask'))
  Promise.resolve().then(() => console.log('C. Promise.then'))
})

// 출력:
// A. nextTick (nextTick Queue가 먼저)
// B. queueMicrotask (Microtask Queue - 등록 순서대로)
// C. Promise.then (Microtask Queue - 등록 순서대로)
