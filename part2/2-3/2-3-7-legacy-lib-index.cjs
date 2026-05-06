/**
 * 예제 2.3.7 직접적인 혼용 시나리오
 * 실행: node examples/part2/2-3/2-3-7-legacy-lib-index.cjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 직접 혼용 시나리오 시연 (my-validator 의존)
 */
// legacy-lib/index.cjs
// 이 라이브러리 내부에서...
const { validate } = require('my-validator')  // CommonJS 버전 로드