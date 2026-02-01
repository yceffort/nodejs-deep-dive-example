/**
 * 예제 2.3.40 상태 파일의 클래스를 사용하는 CommonJS
 * 실행: node examples/part2/2-3/2-3-40-dist-index.cjs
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