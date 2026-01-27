/**
 * 핸들 활성 상태 변화 확인 예제
 *
 * 실행: node examples/part1/1-2/1-2-1-handle-lifecycle.js
 */
const net = require('node:net')

function status(server) {
  return `listening: ${server.listening}, _handle: ${server._handle ? '활성' : 'null'}`
}

const server = net.createServer()
console.log('1. 생성 직후:', status(server))

server.listen(8080, () => {
  console.log('2. listen 후:', status(server))
  server.close(() => {
    console.log('3. close 후:', status(server))
  })
})
