/**
 * 활성 핸들로 계속 실행되는 서버 예제
 *
 * 실행: node examples/part1/1-3/1-3-4-ref-count-server.js
 */
// examples/part1/1-3/1-3-4-ref-count-server.js
const http = require('http')

const server = http.createServer((req, res) => {
  res.end('Hello')
})

server.listen(3000)
console.log('서버 시작 - 프로세스가 계속 실행됨')
// server가 활성 핸들이므로 프로세스가 계속 실행됨
