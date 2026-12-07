/**
 * 파일을 읽어 응답하는 HTTP 요청 흐름 예제
 *
 * 실행: node examples/ch01/1-3/1-3-6-http-journey.js
 */
// examples/ch01/1-3/1-3-6-http-journey.js
import http from 'http'
import fs from 'fs'

const server = http.createServer((req, res) => {
  console.log(`[${Date.now()}] 요청 핸들러 시작 (poll phase)`)

  fs.readFile(new URL('./data.json', import.meta.url), (err, data) => {
    console.log(`[${Date.now()}] 파일 읽기 완료 (poll phase)`)

    if (err) {
      res.writeHead(500)
      res.end('Error')
      return
    }

    setImmediate(() => {
      console.log(`[${Date.now()}] setImmediate (check phase)`)
    })

    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(data)
    console.log(`[${Date.now()}] 응답 전송 완료`)
  })
})

server.listen(3000, () => {
  console.log('서버 시작: http://localhost:3000')
})
