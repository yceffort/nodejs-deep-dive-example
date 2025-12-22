// examples/part1/1-4/1-4-1-nexttick-vs-microtask.js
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
