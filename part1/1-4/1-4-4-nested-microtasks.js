// examples/part1/1-4/1-4-4-nested-microtasks.js
let state = 'initial'

// ESM top-level에서는 순서가 다르게 보일 수 있으므로 일반 콜백 경계에서 비교한다.
setImmediate(() => {
  process.nextTick(() => {
    state = 'updated by nextTick'
  })

  Promise.resolve().then(() => {
    console.log('Promise sees:', state)
  })
})
