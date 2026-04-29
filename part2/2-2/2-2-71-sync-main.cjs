/**
 * 예제 2.2.71 require()로 ESM 로드
 * 실행: node examples/part2/2-2/2-2-71-sync-main.cjs
 * Node.js 20.19.0+/22.12.0+ 이상
 */
// examples/part2/2-2/2-2-71-sync-main.cjs
// 2-2-71-sync-main.js
const esm = require('./2-2-71-sync-esm.mjs')  // top-level await가 없는 ESM은 동기 로드 가능
console.log(esm.value)  // 42
