/**
 * 예제 2.2.59 동적 import 기본 사용법
 * 실행: node examples/part2/2-2/2-2-59-import.mjs
 */
// examples/part2/2-2/2-2-59-import.mjs
// 동적 import 기본 사용법
const module = await import('./2-2-59-import-utils.mjs')
console.log(module.default)  // default export
console.log(module.helper)   // named export

// Promise 체인으로도 사용 가능
import('./2-2-59-import-utils.mjs')
  .then(module => {
    console.log(module.helper())
  })
  .catch(err => {
    console.error('모듈 로드 실패:', err)
  })
