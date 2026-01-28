/**
 * 예제 2.2.48 CommonJS 순환 참조
 * 실행: node examples/part2/2-2/2-2-48-commonjs-main.js
 */
// examples/part2/2-2/2-2-48-commonjs-main.js
// 2-2-48-commonjs-main.js
const a = require('./2-2-48-commonjs-a.js')
const b = require('./2-2-48-commonjs-b.js')
