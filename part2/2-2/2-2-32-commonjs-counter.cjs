/**
 * 예제 2.2.32 CommonJS의 값 복사 동작
 * 실행: node examples/part2/2-2/2-2-32-commonjs-counter.cjs
 */
// examples/part2/2-2/2-2-32-commonjs-counter.cjs
// 2-2-32-commonjs-counter.js
let count = 0
function increment() {
  count++
}
module.exports = { count, increment }
