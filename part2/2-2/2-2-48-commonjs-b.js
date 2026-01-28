/**
 * 예제 2.2.48 CommonJS 순환 참조
 * 실행: node examples/part2/2-2/2-2-48-commonjs-main.js
 */
// examples/part2/2-2/2-2-48-commonjs-b.js
// 2-2-48-commonjs-b.js
console.log('b.js 시작')
exports.done = false
const a = require('./2-2-48-commonjs-a.js')
console.log('b.js에서 a.done:', a.done)
exports.done = true
console.log('b.js 완료')
