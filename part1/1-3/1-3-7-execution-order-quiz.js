// examples/part1/1-3/1-3-7-execution-order-quiz.js
setTimeout(() => console.log('setTimeout'), 0)
setImmediate(() => console.log('setImmediate'))
Promise.resolve().then(() => console.log('Promise'))
process.nextTick(() => console.log('nextTick'))
console.log('동기')
