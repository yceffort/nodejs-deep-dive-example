/**
 * 예제 2.2.46 CommonJS 순환 참조
 * 실행: node examples/part2/2-2/2-2-46-commonjs-main.cjs
 */
// examples/part2/2-2/2-2-46-commonjs-main.cjs
// 2-2-46-commonjs-main.js
const a = require('./2-2-46-commonjs-a.cjs')
const b = require('./2-2-46-commonjs-b.cjs')
