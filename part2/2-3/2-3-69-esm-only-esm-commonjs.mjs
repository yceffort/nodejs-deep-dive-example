/**
 * 예제 2.3.69 ESM-only 패키지의 CommonJS 사용 (기존 방식)
 * 실행: node examples/part2/2-3/2-3-69-esm-only-esm-commonjs.mjs
 */
// CommonJS에서 ESM-only 패키지를 사용하려면 비동기 import() 필요
async function main() {
  const { someFunction } = await import('esm-only-package')
  someFunction()
}
main()