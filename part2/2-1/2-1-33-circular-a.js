/**
 * 예제 2.1.33 순환 참조 - a.js
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-33-circular-main.js
 */

console.log('a.js 시작')
exports.done = false
const b = require('./2-1-33-circular-b')
console.log('a.js에서 b.done:', b.done)
exports.done = true
console.log('a.js 끝')
