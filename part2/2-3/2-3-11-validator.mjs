/**
 * 예제 2.3.11 ESM에서 생성된 에러를 CommonJS에서 instanceof 검사 - 검증 모듈
 *
 * ESM 모듈에서 ValidationError를 생성하여 던진다.
 */

import { ValidationError } from './2-3-10-error-types.mjs'

export function validate(data) {
  if (!data.email) {
    throw new ValidationError('이메일은 필수입니다', 'email')
  }
  if (!data.name) {
    throw new ValidationError('이름은 필수입니다', 'name')
  }
  return true
}
