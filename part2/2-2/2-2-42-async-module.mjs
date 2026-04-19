/**
 * 예제 2.2.42 CommonJS에서 TLA 모듈 require 불가
 * 실행: node examples/part2/2-2/2-2-42-commonjs-main.cjs
 */
// examples/part2/2-2/2-2-42-async-module.mjs
// 2-2-42-async-module.mjs
export const data = await Promise.resolve('async data')
