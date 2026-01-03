/**
 * 예제 2.3.14 instanceof 대안: 덕 타이핑과 Symbol 브랜딩
 *
 * Dual Package Hazard 상황에서 instanceof가 실패할 때 사용할 수 있는
 * 대안적 타입 검사 방법을 보여준다.
 *
 * 실행: node examples/part2/2-3/2-3-14-type-check-alternatives.mjs
 */

// 방법 1: 덕 타이핑 (Duck Typing)
function isValidationErrorDuck(error) {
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

// 테스트
console.log('=== instanceof 대안 테스트 ===\n')

const error = new ValidationError('이메일은 필수입니다', 'email')

console.log('1. instanceof 검사:')
console.log('   error instanceof ValidationError:', error instanceof ValidationError)

console.log('\n2. 덕 타이핑:')
console.log('   isValidationErrorDuck(error):', isValidationErrorDuck(error))

console.log('\n3. Symbol 브랜딩:')
console.log('   ValidationError.isValidationError(error):', ValidationError.isValidationError(error))

// Symbol.for()는 전역 심볼 레지스트리를 사용
console.log('\n=== Symbol.for() 특성 ===')
const sym1 = Symbol.for('my-errors.ValidationError')
const sym2 = Symbol.for('my-errors.ValidationError')
console.log('Symbol.for() 결과 동일:', sym1 === sym2) // true

// 일반 Symbol은 매번 새로운 심볼 생성
const sym3 = Symbol('my-errors.ValidationError')
const sym4 = Symbol('my-errors.ValidationError')
console.log('일반 Symbol() 결과 동일:', sym3 === sym4) // false

console.log('\n[핵심] Symbol.for()는 ESM과 CommonJS 양쪽에서 같은 심볼을 반환합니다.')
console.log('따라서 브랜딩 검사가 Dual Package Hazard 상황에서도 정상 동작합니다.')
