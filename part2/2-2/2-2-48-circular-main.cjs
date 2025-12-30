/**
 * 예제 2.2.48 CommonJS 순환 참조 - main.cjs
 *
 * 실행 방법:
 *   node examples/part2/2-2/2-2-48-circular-main.cjs
 *
 * 예상 출력:
 *   a.cjs 시작
 *   b.cjs 시작
 *   b.cjs에서 a.done: false
 *   b.cjs 완료
 *   a.cjs에서 b.done: true
 *   a.cjs 완료
 */

const a = require('./2-2-48-circular-a.cjs')
const b = require('./2-2-48-circular-b.cjs')
