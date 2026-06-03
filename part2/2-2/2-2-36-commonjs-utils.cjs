/**
 * 예제 2.2.36 CommonJS의 동기적 실행
 * 실행: node examples/part2/2-2/2-2-36-commonjs-app.cjs
 */
// examples/part2/2-2/2-2-36-commonjs-utils.cjs
// 2-2-36-commonjs-utils.js
console.log('utils.js 시작')
const { format } = require('./2-2-36-commonjs-app-helper.cjs')  // 여기서 helper.js로 점프
console.log('utils.js 완료')
module.exports = { log: (msg) => console.log(format(msg)) }
