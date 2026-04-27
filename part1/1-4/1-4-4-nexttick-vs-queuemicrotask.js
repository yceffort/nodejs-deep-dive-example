// examples/part1/1-4/1-4-4-nexttick-vs-queuemicrotask.js
// ESM top-level에서는 순서가 다르게 보일 수 있으므로 일반 콜백 경계에서 비교한다.
setImmediate(() => {
  process.nextTick(() => console.log('1. nextTick'))
  queueMicrotask(() => console.log('2. queueMicrotask'))
  Promise.resolve().then(() => console.log('3. Promise.then'))
})

// 출력:
// 1. nextTick
// 2. queueMicrotask
// 3. Promise.then
