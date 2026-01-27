/**
 * poll phase 대기 상태 확인 예제
 *
 * 실행: node examples/part1/1-3/1-3-3-poll-blocking.js
 */
// examples/part1/1-3/1-3-3-poll-blocking.js
const http = require('http')

const server = http.createServer((req, res) => {
  res.end('Hello')
})

server.listen(3000, () => {
  console.log('서버 시작')
  console.log('이벤트 루프는 poll phase에서 새 연결을 기다림')
  console.log('CPU 사용률: 거의 0%')
})
