/**
 * 예제 2.3.40 상태 파일의 클래스를 사용하는 CommonJS
 * 실행: node examples/part2/2-3/2-3-40-dist-index.cjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 상태 파일 클래스 사용 CJS 시연 (../state.cjs 가상 경로)
 */
// dist/index.cjs
const state = require('../state.cjs')

const ValidationError = state.ValidationError

function validate(data) {
  if (!data.email) {
    throw new ValidationError('이메일은 필수입니다', 'email')
  }
}

module.exports = { ValidationError, validate }