/**
 * 예제 2.2.72 ESM에서 CommonJS 로드
 * 실행: node examples/part2/2-2/2-2-72-esm-commonjs-cjs-module.mjs
 */
// examples/part2/2-2/2-2-72-esm-commonjs-cjs-module.cjs
// 2-2-72-esm-commonjs-cjs-module.cjs
// ESM의 named import가 정적으로 감지되도록 exports 속성에 직접 할당한다.
// (cjs-module-lexer가 이 패턴에서만 named export를 추출할 수 있다.)
exports.name = 'CommonJS Module'
exports.greet = function (name) {
  return `Hello, ${name}!`
}
