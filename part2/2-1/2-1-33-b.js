/**
 * 예제 2.1.33 순환 참조 기본 예제 (b)
 * 실행: node examples/part2/2-1/2-1-33-main.js
 */
// examples/part2/2-1/2-1-33-b.js
console.log('b.js 시작')
exports.done = false
const a = require('./2-1-33-a')
console.log('b.js에서 a.done:', a.done)
exports.done = true
console.log('b.js 끝')
