/**
 * 예제 2.3.39 상태 파일의 클래스를 사용하는 ESM
 * 실행: node examples/part2/2-3/2-3-39-dist-index.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 상태 파일 클래스 사용 ESM 시연 (../state.cjs 가상 경로)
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