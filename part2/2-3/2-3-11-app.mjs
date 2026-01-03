/**
 * 예제 2.3.11 ESM에서 생성된 에러를 CommonJS에서 instanceof 검사 - 메인 앱
 *
 * ESM validator에서 던진 에러를 CommonJS error-handler에서 처리한다.
 *
 * 실행: node examples/part2/2-3/2-3-11-app.mjs
 */

import { validate } from './2-3-11-validator.mjs'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const { handleError } = require('./2-3-11-error-handler.cjs')

console.log('=== instanceof 검사 테스트 ===\n')

try {
  validate({}) // 이메일 없음 → ValidationError 발생
} catch (error) {
  const result = handleError(error)
  console.log('\n처리 결과:', result)
}

console.log('\n[참고] 실제 Dual Package Hazard에서는 instanceof 검사가 실패합니다.')
console.log('이 예제에서는 덕 타이핑(이름 기반 검사)을 사용하여 문제를 우회했습니다.')
