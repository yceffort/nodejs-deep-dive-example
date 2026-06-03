/**
 * 예제 2.2.46 CommonJS 순환 참조
 * 실행: node examples/part2/2-2/2-2-46-commonjs-main.cjs
 */
// examples/part2/2-2/2-2-46-commonjs-b.cjs
// 2-2-46-commonjs-b.js
console.log('b.js 시작')
exports.done = false
const a = require('./2-2-46-commonjs-a.cjs')
console.log('b.js에서 a.done:', a.done)
exports.done = true
console.log('b.js 완료')
