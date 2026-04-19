/**
 * 예제 2.2.69 CommonJS에서 ESM 로드
 * 실행: node examples/part2/2-2/2-2-69-commonjs-esm-esm-module.cjs
 */
// examples/part2/2-2/2-2-69-commonjs-esm-esm-module.cjs
// 2-2-69-commonjs-esm-esm-module.cjs
async function main() {
  // CommonJS에서 ESM을 import()로 로드
  const esmModule = await import('./2-2-69-commonjs-esm-esm-module.mjs')

  console.log(esmModule.greeting)      // 'Hello from ESM'
  console.log(esmModule.default('World'))  // 'Hello from ESM, World!'
}

main()
