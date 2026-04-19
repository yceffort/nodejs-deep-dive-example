/**
 * 예제 2.2.48 CommonJS 순환 참조
 * 실행: node examples/part2/2-2/2-2-48-commonjs-main.cjs
 */
// examples/part2/2-2/2-2-48-commonjs-main.cjs
// 2-2-48-commonjs-main.js
const a = require('./2-2-48-commonjs-a.cjs')
const b = require('./2-2-48-commonjs-b.cjs')
