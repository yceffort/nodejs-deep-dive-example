/**
 * 예제 2.3.69 ESM-only 패키지의 CommonJS 사용 (기존 방식)
 * 실행: node examples/part2/2-3/2-3-69-esm-only-esm-commonjs.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM-only 패키지 사용 시연 (esm-only-package 의존)
 */
// CommonJS에서 ESM-only 패키지를 사용하려면 비동기 import() 필요
async function main() {
  const { someFunction } = await import('esm-only-package')
  someFunction()
}
main()