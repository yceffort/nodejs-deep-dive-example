/**
 * 예제 2.3.11 ESM에서 생성된 에러를 CommonJS에서 instanceof 검사 - 에러 핸들러
 *
 * CommonJS 모듈에서 ValidationError를 import하여 instanceof 검사를 수행한다.
 * Dual Package Hazard 상황에서는 이 검사가 실패한다.
 *
 * 참고: 이 예제는 개념 설명용입니다. 실제로 Dual Package Hazard를 재현하려면
 * 패키지의 exports 설정에서 require/import가 다른 파일을 가리켜야 합니다.
 */

// 참고: 실제로는 require('my-errors')처럼 패키지에서 가져와야 함
// 여기서는 개념 설명을 위해 에러 이름 기반 검사로 대체

function handleError(error) {
  // 실제 Dual Package Hazard 상황에서는 이 검사가 실패함
  // error instanceof ValidationError → false

  // 대안: 이름 기반 검사 (덕 타이핑)
  if (error && error.name === 'ValidationError' && error.field) {
    console.log(`검증 오류 - 필드: ${error.field}, 메시지: ${error.message}`)
    return { type: 'validation', field: error.field }
  }

  console.log('알 수 없는 오류:', error.message)
  return { type: 'unknown' }
}

module.exports = { handleError }
