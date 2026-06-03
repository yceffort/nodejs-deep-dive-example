/**
 * 예제 2.2.46 CommonJS 순환 참조
 * 실행: node examples/part2/2-2/2-2-46-commonjs-main.cjs
 */
// examples/part2/2-2/2-2-46-commonjs-a.cjs
// 2-2-46-commonjs-a.js
console.log('a.js 시작')
exports.done = false
const b = require('./2-2-46-commonjs-b.cjs')
console.log('a.js에서 b.done:', b.done)
exports.done = true
console.log('a.js 완료')
