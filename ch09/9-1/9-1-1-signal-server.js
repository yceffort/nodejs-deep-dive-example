/**
 * 9.1.1 PID 1 시그널 테스트용 HTTP 서버
 *
 * SIGTERM 수신 시 로그를 남기고 종료한다.
 * Docker 컨테이너에서 CMD 형태에 따라 SIGTERM이 도달하는지 확인하는 데 사용한다.
 *
 * 실행: node 9-1-1-signal-server.js
 */
import http from 'node:http'

const server = http.createServer((req, res) => {
  res.end(`PID: ${process.pid}\n`)
})

process.on('SIGTERM', () => {
  console.log(`[${new Date().toISOString()}] SIGTERM received (PID: ${process.pid})`)
  server.close(() => {
    console.log('Server closed. Exiting.')
    process.exit(0)
  })
})

server.listen(3000, () => {
  console.log(`Server running on port 3000 (PID: ${process.pid})`)
})
