/**
 * 예제 2.2.38 CommonJS의 동기적 실행
 * 실행: node examples/part2/2-2/2-2-38-commonjs-app.cjs
 */
// examples/part2/2-2/2-2-38-commonjs-app.cjs
// 2-2-38-commonjs-app.js
console.log('app.js 시작')
const { log } = require('./2-2-38-commonjs-utils.cjs')  // 여기서 utils.js로 점프
console.log('app.js 완료')
