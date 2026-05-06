/**
 * 예제 2.3.14 ESM에서 생성된 에러를 CommonJS에서 instanceof 검사
 * 실행: node examples/part2/2-3/2-3-14-error-handler.cjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo instanceof 검사 실패 시연 (외부 패키지 my-errors 의존)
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