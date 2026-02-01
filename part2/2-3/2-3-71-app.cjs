/**
 * 예제 2.3.71 require()로 ESM 로드
 * 실행: node examples/part2/2-3/2-3-71-app.cjs
 */
// app.cjs (CommonJS)
const { add, PI } = require('./math.mjs')

console.log(add(1, 2))  // 3
console.log(PI)         // 3.14159