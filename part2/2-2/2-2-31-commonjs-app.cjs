/**
 * 예제 2.2.31 CommonJS의 값 복사 동작
 * 실행: node examples/part2/2-2/2-2-31-commonjs-app.cjs
 */
// examples/part2/2-2/2-2-31-commonjs-app.cjs
// 2-2-31-commonjs-app.js
const { count, increment } = require('./2-2-31-commonjs-counter.cjs')

console.log(count)  // 0
increment()
console.log(count)  // 0 - 여전히 0! 복사본이기 때문
increment()
console.log(count)  // 0
