/**
 * 동기 파일 읽기로 블로킹되는 서버 예제
 *
 * 실행: node examples/part1/1-3/1-3-6-blocking-server.js
 */
// examples/part1/1-3/1-3-6-blocking-server.js
const http = require('http')
const fs = require('fs')

const server = http.createServer((req, res) => {
  // 문제: 동기적 파일 읽기
  const data = fs.readFileSync('./data.json')
  res.end(data)
})

server.listen(3000)
