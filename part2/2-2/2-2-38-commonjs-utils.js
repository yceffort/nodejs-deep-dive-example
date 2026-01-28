/**
 * 예제 2.2.38 CommonJS의 동기적 실행
 * 실행: node examples/part2/2-2/2-2-38-commonjs-app.js
 */
// examples/part2/2-2/2-2-38-commonjs-utils.js
// 2-2-38-commonjs-utils.js
console.log('utils.js 시작')
const { format } = require('./2-2-38-commonjs-app-helper.js')  // 여기서 helper.js로 점프
console.log('utils.js 완료')
module.exports = { log: (msg) => console.log(format(msg)) }
