/**
 * 예제 2.3.73 top-level await ESM을 require()하면 오류 발생
 * 실행: node examples/part2/2-3/2-3-73-app.cjs
 *
 * ⚠️ 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo TLA ESM require 에러 시연 (./async-module.mjs 가상 경로)
 */
// app.cjs
const { config } = require('./async-module.mjs')
// Error: require() cannot be used on an ES module that contains top-level await