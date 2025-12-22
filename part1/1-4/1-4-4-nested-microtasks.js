// examples/part1/1-4/1-4-4-nested-microtasks.js
let state = 'initial'

process.nextTick(() => {
  state = 'updated by nextTick'
})

Promise.resolve().then(() => {
  console.log('Promise sees:', state)
})
