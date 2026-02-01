/**
 * 예제 2.3.38 클래스를 포함한 상태 파일
 * 실행: node examples/part2/2-3/2-3-38-state.cjs
 */
// state.cjs
class ValidationError extends Error {
  constructor(message, field) {
    super(message)
    this.name = 'ValidationError'
    this.field = field
  }
}

module.exports = {
  ValidationError,
  errors: []
}