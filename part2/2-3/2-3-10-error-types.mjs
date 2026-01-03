/**
 * 예제 2.3.10 커스텀 에러 클래스 정의
 *
 * ValidationError 클래스를 정의하여 필드별 검증 오류를 표현한다.
 *
 * 실행: node examples/part2/2-3/2-3-10-error-types.mjs
 */

export class ValidationError extends Error {
  constructor(message, field) {
    super(message)
    this.name = 'ValidationError'
    this.field = field
  }
}

// 테스트
if (import.meta.url === `file://${process.argv[1]}`) {
  const error = new ValidationError('이메일은 필수입니다', 'email')

  console.log('name:', error.name)
  console.log('message:', error.message)
  console.log('field:', error.field)
  console.log('instanceof Error:', error instanceof Error)
  console.log('instanceof ValidationError:', error instanceof ValidationError)
}
