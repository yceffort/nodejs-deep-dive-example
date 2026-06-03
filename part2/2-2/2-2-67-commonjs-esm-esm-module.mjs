/**
 * 예제 2.2.67 CommonJS에서 ESM 로드
 * 실행: node examples/part2/2-2/2-2-67-commonjs-esm-esm-module.mjs
 */
// examples/part2/2-2/2-2-67-commonjs-esm-esm-module.mjs
// 2-2-67-commonjs-esm-esm-module.mjs
export const greeting = 'Hello from ESM'
export default function greet(name) {
  return `${greeting}, ${name}!`
}
