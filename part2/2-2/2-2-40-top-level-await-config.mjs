/**
 * 예제 2.2.40 Top-Level Await 사용
 * 실행: node examples/part2/2-2/2-2-40-top-level-await-config-app.mjs
 */
// examples/part2/2-2/2-2-40-top-level-await-config.mjs
// 2-2-40-top-level-await-config.mjs
console.log('config.js 평가 시작')
const response = await fetch('https://api.example.com/config')
export const config = await response.json()
console.log('config.js 평가 완료')
