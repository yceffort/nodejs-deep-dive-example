/**
 * 예제 2.3.14 ESM에서 생성된 에러를 CommonJS에서 instanceof 검사
 * 실행: node examples/part2/2-3/2-3-14-validator.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo instanceof 검사 실패 시연 (외부 패키지 my-errors 의존)
 */
// validator.mjs (ESM)
import { ValidationError } from 'my-errors'

export function validate(data) {
  if (!data.email) {
    throw new ValidationError('이메일은 필수입니다', 'email')
  }
}