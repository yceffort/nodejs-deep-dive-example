/**
 * 동기 파일 읽기로 블로킹되는 서버 예제
 *
 * 실행: node examples/ch01/1-3/1-3-6-blocking-server.js
 */
// examples/ch01/1-3/1-3-6-blocking-server.js
import http from 'http'
import fs from 'fs'

const server = http.createServer((req, res) => {
  // 문제: 동기적 파일 읽기
  const data = fs.readFileSync(new URL('./data.json', import.meta.url))
  res.end(data)
})

server.listen(3000)
