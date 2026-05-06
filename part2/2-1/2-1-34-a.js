/**
 * 예제 2.1.34 순환 참조 기본 예제 (a)
 * 실행: node examples/part2/2-1/2-1-34-main.js
 */
// examples/part2/2-1/2-1-34-a.js
console.log('a.js 시작')
exports.done = false
const b = require('./2-1-34-b')
console.log('a.js에서 b.done:', b.done)
exports.done = true
console.log('a.js 끝')
