/**
 * 예제 2.3.73 top-level await ESM을 require()하면 오류 발생
 * 실행: node examples/part2/2-3/2-3-73-app.cjs
 * @demo TLA ESM require 에러 시연
 */
// app.cjs
const { config } = require('./2-3-72-async-module.mjs')
// Error: require() cannot be used on an ES module that contains top-level await
