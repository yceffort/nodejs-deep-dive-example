/**
 * 예제 2.2.6 Top-Level Await와 비동기 모듈 로딩
 * 실행: node examples/part2/2-2/2-2-6-top-level-await-config-app.mjs
 */
// examples/part2/2-2/2-2-6-top-level-await-config.mjs
// 2-2-6-top-level-await-config.mjs
const response = await fetch('https://api.example.com/config')
export const config = await response.json()
