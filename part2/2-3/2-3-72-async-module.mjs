/**
 * 예제 2.3.72 top-level await가 있는 ESM
 * 실행: node examples/part2/2-3/2-3-72-async-module.mjs
 * @demo TLA가 있는 ESM 예제
 */
// 2-3-72-async-module.mjs (top-level await 사용)
const raw = await Promise.resolve('{"feature":true}')
export const config = JSON.parse(raw)
