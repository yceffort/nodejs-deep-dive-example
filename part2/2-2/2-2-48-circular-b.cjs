/**
 * 예제 2.2.48 CommonJS 순환 참조 - b.cjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-48-circular-main.cjs
 */

console.log('b.cjs 시작')
exports.done = false
const a = require('./2-2-48-circular-a.cjs')
console.log('b.cjs에서 a.done:', a.done)
exports.done = true
console.log('b.cjs 완료')
