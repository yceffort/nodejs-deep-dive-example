/**
 * 서버와 타이머 상호작용 확인 예제
 *
 * 실행: node examples/part1/1-3/1-3-3-poll-timeout-server.js
 */
// examples/part1/1-3/1-3-3-poll-timeout-server.js
const start = Date.now()

// 500ms 타이머 설정
setTimeout(() => {
  console.log(`타이머 실행: ${Date.now() - start}ms`)
}, 500)

// poll phase에서 연결을 기다리는 서버
const http = require('http')
const server = http.createServer()

server.listen(0, () => {
  console.log(`서버 시작: ${Date.now() - start}ms`)

  // 1초 후 서버 종료
  setTimeout(() => {
    server.close()
    console.log(`서버 종료: ${Date.now() - start}ms`)
  }, 1000)
})
