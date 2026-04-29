/**
 * 예제 2.2.70 CommonJS에서 비동기 import 처리
 * 실행: node examples/part2/2-2/2-2-70-commonjs-import-cjs-module.cjs
 */
// examples/part2/2-2/2-2-70-commonjs-import-cjs-module.cjs
// 2-2-70-commonjs-import-cjs-module.cjs

// ❌ CommonJS에서는 top-level await 불가
// const esm = await import('./2-2-70-commonjs-import-cjs-module-esm-module.mjs') // SyntaxError

// ✅ async IIFE 사용
(async () => {
  const esm = await import('./2-2-70-commonjs-import-cjs-module-esm-module.mjs')
  console.log(esm.default.name)
})()

// ✅ Promise 체인 사용
import('./2-2-70-commonjs-import-cjs-module-esm-module.mjs').then(esm => {
  console.log(esm.default.name)
})
