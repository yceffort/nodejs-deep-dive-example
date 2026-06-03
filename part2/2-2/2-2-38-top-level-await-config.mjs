/**
 * 예제 2.2.38 Top-Level Await 사용
 * 실행: node examples/part2/2-2/2-2-38-top-level-await-config-app.mjs
 */
// examples/part2/2-2/2-2-38-top-level-await-config.mjs
// 2-2-38-top-level-await-config.mjs
console.log('config.js 평가 시작')
// 실제 네트워크 요청 대신 비동기 작업을 시뮬레이션 (TLA 동작 자체가 핵심)
const response = await Promise.resolve({
  json: async () => ({ apiUrl: 'https://api.example.com', timeout: 5000 }),
})
export const config = await response.json()
console.log('config.js 평가 완료')
