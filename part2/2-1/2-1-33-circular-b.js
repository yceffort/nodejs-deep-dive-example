/**
 * 예제 2.1.33 순환 참조 - b.js
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-33-circular-main.js
 */

console.log('b.js 시작')
exports.done = false
const a = require('./2-1-33-circular-a')
console.log('b.js에서 a.done:', a.done)  // false - 불완전한 exports!
exports.done = true
console.log('b.js 끝')
