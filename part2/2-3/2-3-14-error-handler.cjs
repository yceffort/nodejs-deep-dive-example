/**
 * 예제 2.3.14 ESM에서 생성된 에러를 CommonJS에서 instanceof 검사
 * 실행: node examples/part2/2-3/2-3-14-error-handler.cjs
 */
// error-handler.cjs (CommonJS)
const { ValidationError } = require('my-errors')

function handleError(error) {
  if (error instanceof ValidationError) {
    console.log(`검증 오류 - 필드: ${error.field}, 메시지: ${error.message}`)
    return { type: 'validation', field: error.field }
  }

  console.log('알 수 없는 오류:', error.message)
  return { type: 'unknown' }
}

module.exports = { handleError }