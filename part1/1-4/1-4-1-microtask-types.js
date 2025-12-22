// examples/part1/1-4/1-4-1-microtask-types.js
// Microtask Queue에 들어가는 것들
Promise.resolve().then(() => console.log('1. Promise.then'))
Promise.reject().catch(() => console.log('2. Promise.catch'))
Promise.resolve().finally(() => console.log('3. Promise.finally'))
queueMicrotask(() => console.log('4. queueMicrotask'))

console.log('5. 동기 코드')
