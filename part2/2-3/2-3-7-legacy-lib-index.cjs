/**
 * 예제 2.3.7 직접적인 혼용 시나리오
 * 실행: node examples/part2/2-3/2-3-7-legacy-lib-index.cjs
 */
// legacy-lib/index.cjs
// 이 라이브러리 내부에서...
const { validate } = require('my-validator')  // CommonJS 버전 로드