// examples/part1/1-4/1-4-4-microtask-order.js
queueMicrotask(() => console.log('1. queueMicrotask 첫 번째'))
Promise.resolve().then(() => console.log('2. Promise.then'))
queueMicrotask(() => console.log('3. queueMicrotask 두 번째'))

// 출력:
// 1. queueMicrotask 첫 번째
// 2. Promise.then
// 3. queueMicrotask 두 번째
