/**
 * 예제 2.3.71 require()로 ESM 로드
 * 실행: node examples/part2/2-3/2-3-71-app.cjs
 *
 * ⚠️ 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo require()로 ESM 로드 시연 (./math.mjs 가상 경로)
 */
// app.cjs (CommonJS)
const { add, PI } = require('./math.mjs')

console.log(add(1, 2))  // 3
console.log(PI)         // 3.14159