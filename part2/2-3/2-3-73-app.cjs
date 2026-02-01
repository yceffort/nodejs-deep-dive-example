/**
 * 예제 2.3.73 top-level await ESM을 require()하면 오류 발생
 * 실행: node examples/part2/2-3/2-3-73-app.cjs
 */
// app.cjs
const { config } = require('./async-module.mjs')
// Error: require() cannot be used on an ES module that contains top-level await