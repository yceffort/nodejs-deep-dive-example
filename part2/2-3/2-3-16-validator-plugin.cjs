/**
 * 예제 2.3.16 ESM과 CommonJS 플러그인 등록 - CommonJS 플러그인
 *
 * 참고: 이 예제는 개념 설명용입니다.
 * 실제로 Dual Package Hazard를 재현하려면 패키지의 exports 설정에서
 * require/import가 다른 파일을 가리켜야 합니다.
 *
 * CommonJS에서 ESM 모듈을 직접 require할 수 없으므로,
 * 이 파일은 독립적으로 실행되지 않습니다.
 */

// 실제 Dual Package Hazard 상황에서는:
// const { registerPlugin } = require('my-plugin-system')
//
// registerPlugin('validator', {
//   name: 'validator',
//   execute(context) {
//     if (!context.data) {
//       throw new Error('데이터가 없습니다')
//     }
//   }
// })

console.log('[CJS] validator 플러그인 (개념 예시)')
console.log('실제로는 패키지의 exports 설정이 require/import를 분리해야 합니다.')

module.exports = {
  validatorPlugin: {
    name: 'validator',
    execute(context) {
      if (!context.data) {
        throw new Error('데이터가 없습니다')
      }
    }
  }
}
