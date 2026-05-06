/**
 * 예제 2.3.15 instanceof 검사 실패 결과
 * 실행: node examples/part2/2-3/2-3-15-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo instanceof 검사 실패 결과 시연 (가상 모듈 의존)
 */
// app.mjs
import { validate } from './validator.mjs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { handleError } = require('./error-handler.cjs')

try {
  validate({})  // 이메일 없음 → ValidationError 발생
} catch (error) {
  const result = handleError(error)
  console.log('처리 결과:', result)
}
