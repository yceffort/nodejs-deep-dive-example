/**
 * 예제 2.3.13 커스텀 에러 클래스 정의
 * 실행: node examples/part2/2-3/2-3-13-error-types.mjs
 */
// error-types.mjs
export class ValidationError extends Error {
  constructor(message, field) {
    super(message)
    this.name = 'ValidationError'
    this.field = field
  }
}