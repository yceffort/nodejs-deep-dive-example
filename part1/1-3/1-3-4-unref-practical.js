/**
 * unref 실전 사용 예제
 *
 * 실행: node examples/part1/1-3/1-3-4-unref-practical.js
 */
// examples/part1/1-3/1-3-4-unref-practical.js
const http = require('http')

// 정기적인 헬스 체크 타이머 (프로세스 종료를 막지 않음)
const healthCheck = setInterval(() => {
  console.log('헬스 체크:', new Date().toISOString())
}, 5000)
healthCheck.unref()

// 메트릭 수집 타이머 (프로세스 종료를 막지 않음)
const metrics = setInterval(() => {
  console.log('메모리 사용량:', process.memoryUsage().heapUsed)
}, 10000)
metrics.unref()

const server = http.createServer((req, res) => {
  res.end('Hello')
})

server.listen(3000, () => {
  console.log('서버 시작')
})

// 10초 후 서버 종료 테스트
setTimeout(() => {
  console.log('서버 종료')
  server.close()
  // 서버가 종료되면 healthCheck와 metrics 타이머만 남지만,
  // unref 상태이므로 프로세스도 종료됨
}, 10000)
