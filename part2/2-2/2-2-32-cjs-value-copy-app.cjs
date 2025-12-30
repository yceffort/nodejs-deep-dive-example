/**
 * 예제 2.2.32 CommonJS 값 복사 - app.cjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-32-cjs-value-copy-app.cjs
 *
 * 예상 출력:
 *   0
 *   0
 *   0
 */

const { count, increment } = require('./2-2-32-cjs-value-copy-counter.cjs')

console.log(count)  // 0
increment()
console.log(count)  // 0 - 여전히 0! 복사본이기 때문
increment()
console.log(count)  // 0
