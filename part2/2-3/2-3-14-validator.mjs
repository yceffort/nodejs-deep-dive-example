/**
 * 예제 2.3.14 ESM에서 생성된 에러를 CommonJS에서 instanceof 검사
 * 실행: node examples/part2/2-3/2-3-14-validator.mjs
 */
// validator.mjs (ESM)
import { ValidationError } from 'my-errors'

export function validate(data) {
  if (!data.email) {
    throw new ValidationError('이메일은 필수입니다', 'email')
  }
}