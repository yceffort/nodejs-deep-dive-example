/**
 * 예제 2.2.70 CommonJS에서 비동기 import 처리
 * 실행: node examples/part2/2-2/2-2-70-commonjs-import-cjs-module.mjs
 *
 * ⚠️ 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo CommonJS에서 비동기 import 처리 비교 (TLA SyntaxError)
 */
// examples/part2/2-2/2-2-70-commonjs-import-cjs-module.mjs
// 2-2-70-commonjs-import-cjs-module.mjs

// ❌ 최상위에서 await 사용 불가 (CommonJS)
const esm = await import('./2-2-70-commonjs-import-cjs-module-esm-module.mjs')  // SyntaxError

// ✅ async IIFE 사용
(async () => {
  const esm = await import('./2-2-70-commonjs-import-cjs-module-esm-module.mjs')
  console.log(esm.greeting)
})()

// ✅ Promise 체인 사용
import('./2-2-70-commonjs-import-cjs-module-esm-module.mjs').then(esm => {
  console.log(esm.greeting)
})
