/**
 * 예제 2.2.42 CommonJS에서 TLA 모듈 require 불가
 * 실행: node examples/part2/2-2/2-2-42-commonjs-main.cjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo CommonJS에서 TLA 모듈 require 시 ERR_REQUIRE_ASYNC_MODULE 시연
 */
// examples/part2/2-2/2-2-42-commonjs-main.cjs
// 2-2-42-commonjs-main.js
const mod = require('./2-2-42-async-module.mjs')  // ERR_REQUIRE_ASYNC_MODULE
