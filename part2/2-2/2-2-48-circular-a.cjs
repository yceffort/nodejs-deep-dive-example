/**
 * 예제 2.2.48 CommonJS 순환 참조 - a.cjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-48-circular-main.cjs
 */

console.log('a.cjs 시작')
exports.done = false
const b = require('./2-2-48-circular-b.cjs')
console.log('a.cjs에서 b.done:', b.done)
exports.done = true
console.log('a.cjs 완료')
