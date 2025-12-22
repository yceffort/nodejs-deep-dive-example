// examples/part1/1-4/1-4-1-queue-hierarchy.js
const fs = require('fs')

// Phase 큐에 콜백 등록
setTimeout(() => console.log('1. setTimeout (timers phase)'), 0)
setImmediate(() => console.log('2. setImmediate (check phase)'))

// 높은 우선순위 큐에 콜백 등록
process.nextTick(() => console.log('3. nextTick'))
Promise.resolve().then(() => console.log('4. Promise'))

console.log('5. 동기 코드')
