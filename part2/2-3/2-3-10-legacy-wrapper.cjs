/**
 * 예제 2.3.10 ESM과 CommonJS에서 동시에 싱글톤 로드
 * 실행: node examples/part2/2-3/2-3-10-legacy-wrapper.cjs
 */
// legacy-wrapper.cjs (CommonJS 래퍼)
const { getInstance } = require('my-singleton')

module.exports.checkSingleton = function() {
  const instance2 = getInstance()
  console.log('CommonJS에서 가져온 인스턴스:', instance2.id)
}