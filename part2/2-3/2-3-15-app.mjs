/**
 * 예제 2.3.15 instanceof 검사 실패 결과
 * 실행: node examples/part2/2-3/2-3-15-app.mjs
 */
// app.mjs
import { validate } from './validator.mjs'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const { handleError } = require('./error-handler.cjs')

try {
  validate({})  // 이메일 없음 → ValidationError 발생
} catch (error) {
  const result = handleError(error)
  console.log('처리 결과:', result)
}