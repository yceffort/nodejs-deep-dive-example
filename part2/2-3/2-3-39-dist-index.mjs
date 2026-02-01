/**
 * 예제 2.3.39 상태 파일의 클래스를 사용하는 ESM
 * 실행: node examples/part2/2-3/2-3-39-dist-index.mjs
 */
// dist/index.mjs
import state from '../state.cjs'

// 클래스를 상태 파일에서 가져옴
export const ValidationError = state.ValidationError

export function validate(data) {
  if (!data.email) {
    throw new ValidationError('이메일은 필수입니다', 'email')
  }
}