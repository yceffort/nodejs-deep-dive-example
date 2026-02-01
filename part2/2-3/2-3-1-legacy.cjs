/**
 * 예제 2.3.1 ESM과 CommonJS에서 같은 싱글톤이 분리되는 사례
 * 실행: node examples/part2/2-3/2-3-1-legacy.cjs
 */
// legacy.cjs
const { getInstance } = require('my-singleton')

module.exports = { getInstance }