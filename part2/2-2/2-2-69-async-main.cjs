/**
 * 예제 2.2.69 require()로 비동기 ESM 로드 시 실패
 * 실행: node examples/part2/2-2/2-2-69-async-main.cjs
 * Node.js 20.19.0+/22.12.0+ 이상
 */
// examples/part2/2-2/2-2-69-async-main.cjs
// 2-2-69-async-main.js
const asyncEsm = require('./2-2-69-async-esm.mjs')  // ERR_REQUIRE_ASYNC_MODULE
