/**
 * 예제 2.2.42 CommonJS에서 TLA 모듈 require 불가
 * 실행: node examples/part2/2-2/2-2-42-commonjs-main.js
 */
// examples/part2/2-2/2-2-42-commonjs-main.js
// 2-2-42-commonjs-main.js
const mod = require('./2-2-42-async-module.mjs')  // ERR_REQUIRE_ASYNC_MODULE
