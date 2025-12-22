// examples/part1/1-4/1-4-4-nexttick-vs-queuemicrotask.js
process.nextTick(() => console.log('1. nextTick'))
queueMicrotask(() => console.log('2. queueMicrotask'))
Promise.resolve().then(() => console.log('3. Promise.then'))

// 출력:
// 1. nextTick
// 2. queueMicrotask
// 3. Promise.then
