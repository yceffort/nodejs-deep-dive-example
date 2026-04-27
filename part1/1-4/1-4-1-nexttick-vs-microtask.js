// examples/part1/1-4/1-4-1-nexttick-vs-microtask.js
// ESM top-level에서는 순서가 다르게 보일 수 있으므로 일반 콜백 경계에서 비교한다.
setImmediate(() => {
  process.nextTick(() => {
    console.log('nextTick 1')
    Promise.resolve().then(() => console.log('nextTick 안의 Promise'))
  })

  Promise.resolve().then(() => {
    console.log('Promise 1')
    process.nextTick(() => console.log('Promise 안의 nextTick'))
  })

  process.nextTick(() => console.log('nextTick 2'))
  Promise.resolve().then(() => console.log('Promise 2'))
})
