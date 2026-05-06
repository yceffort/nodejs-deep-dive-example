/**
 * 예제 2.3.10 ESM과 CommonJS에서 동시에 싱글톤 로드
 * 실행: node examples/part2/2-3/2-3-10-legacy-wrapper.cjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 동시 싱글톤 로드 시연 (외부 패키지 my-singleton 의존)
 */
// legacy-wrapper.cjs (CommonJS 래퍼)
const { getInstance } = require('my-singleton')

module.exports.checkSingleton = function() {
  const instance2 = getInstance()
  console.log('CommonJS에서 가져온 인스턴스:', instance2.id)
}