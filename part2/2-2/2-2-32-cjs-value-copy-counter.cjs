/**
 * 예제 2.2.32 CommonJS 값 복사 - counter.cjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-32-cjs-value-copy-app.cjs
 */

let count = 0
function increment() {
  count++
}
module.exports = { count, increment }
