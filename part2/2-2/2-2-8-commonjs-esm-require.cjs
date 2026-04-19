/**
 * 예제 2.2.8 CommonJS에서 ESM require의 제약
 * 실행: node examples/part2/2-2/2-2-8-commonjs-esm-require.cjs
 */
// examples/part2/2-2/2-2-8-commonjs-esm-require.cjs
// CommonJS 파일에서
const esmModule = require('./2-2-8-commonjs-esm-require-esm-module.cjs')  // 실험적 기능

// 하지만 Top-Level Await를 쓰는 ESM은 불가능
const asyncModule = require('./2-2-8-commonjs-esm-require-async-module.cjs')  // ERR_REQUIRE_ASYNC_MODULE
