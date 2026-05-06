/**
 * 예제 2.3.17 instanceof 대안: 덕 타이핑과 Symbol 브랜딩
 * 실행: node examples/part2/2-3/2-3-17-instanceof-duck-typing-symbol-branding.js
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 덕 타이핑/Symbol 브랜딩 패턴 의사코드
 */
// 방법 1: 덕 타이핑 (Duck Typing)
function isValidationError(error) {
  return error &&
         error.name === 'ValidationError' &&
         typeof error.field === 'string'
}

// 방법 2: Symbol을 사용한 브랜딩
const VALIDATION_ERROR_BRAND = Symbol.for('my-errors.ValidationError')

class ValidationError extends Error {
  [VALIDATION_ERROR_BRAND] = true

  constructor(message, field) {
    super(message)
    this.name = 'ValidationError'
    this.field = field
  }

  static isValidationError(error) {
    return error && error[VALIDATION_ERROR_BRAND] === true
  }
}

// 사용
if (ValidationError.isValidationError(error)) {
  // ValidationError 처리
}