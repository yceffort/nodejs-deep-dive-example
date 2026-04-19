/**
 * 예제 2.2.71 require()로 ESM 로드 (실험적)
 * 실행: node examples/part2/2-2/2-2-71-sync-main.cjs
 */
// examples/part2/2-2/2-2-71-sync-main.cjs
// 2-2-71-sync-main.js
const esm = require('./2-2-71-sync-esm.mjs')  // 실험적 기능
console.log(esm.value)  // 42
