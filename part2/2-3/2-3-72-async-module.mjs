/**
 * 예제 2.3.72 top-level await가 있는 ESM
 * 실행: node examples/part2/2-3/2-3-72-async-module.mjs
 */
// async-module.mjs (top-level await 사용)
const data = await fetch('https://api.example.com/config')
export const config = await data.json()